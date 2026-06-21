import dotenv from 'dotenv'; 
dotenv.config({ path: '../.env' });

import { JsonRpcProvider, Wallet, Contract, Interface } from 'ethers';

// ✅ 온체인 컨트랙트 주소들 (이미 배포된 값 사용)
const VAULT_ADDRESS = '0xE07119efb1C7ecA97cDCf5f9B5D29ff9bAc0a52F';
const RECEIPTBOOK_ADDRESS = '0x3cb20Fa0d50906cc6BB45279CB4bac110Fe9c8A5';

// ⚙️ 정책 가중치 (탐구적 연구자형)
const POLICY = {
  wKnowledge: 0.4,
  wDiversity: 0.3,
  wReliability: 0.2,
  wCost: 0.1
};

const provider = new JsonRpcProvider(process.env.RPC_URL);
const wallet = new Wallet(process.env.PRIVATE_KEY, provider);

// BudgetVault 컨트랙트 (exec만 있으면 됨)
const vault = new Contract(
  VAULT_ADDRESS,
  ['function exec(address target, bytes data, uint256 value) external'],
  wallet
);

// ReceiptBook 인터페이스 (데이터 인코딩용)
const receiptBookIface = new Interface([
  'function recordReceipt(string cid, string meta)'
]);

/**
 * 1) 오늘의 상태 요약 (단순 버전)
 */
function getTodayState() {
  const now = new Date();
  return {
    date: now.toISOString().slice(0, 10), // YYYY-MM-DD
    timestamp: now.toISOString()
    // 나중에: vault의 spentToday, spentThisWeek 등을 읽어와서 넣을 수 있음
  };
}

/**
 * 2) 실험 후보 생성 (간단 예시 3개)
 */
function generateCandidateExperiments(state) {
  return [
    {
      id: 'exp-1',
      title: '긴 문서 요약 실험',
      description: 'LLM이 긴 텍스트를 요약하는 품질 실험',
      novelty: 0.7
    },
    {
      id: 'exp-2',
      title: '에러 상황 복구 전략 테스트',
      description: 'API 실패 시 재시도/백오프 전략 효과 분석',
      novelty: 0.5
    },
    {
      id: 'exp-3',
      title: '프롬프트 구조 변화에 따른 응답 차이',
      description: '동일 질문에 다른 프롬프트 스타일을 적용해 응답 비교',
      novelty: 0.8
    }
  ];
}

/**
 * 3) 각 실험에 대해 가치 점수 계산
 */
function scoreExperiment(exp) {
  const knowledge = Math.random();   // 0~1 사이 임의값 (지식 획득 기대치)
  const reliability = 0.7;           // 일단 고정값 예시
  const cost = 0.2;                  // 상대적인 비용 (0~1 scale)
  const diversity = exp.novelty;     // 여기서는 novelty를 다양성으로 바로 사용

  const score =
    POLICY.wKnowledge * knowledge +
    POLICY.wDiversity * diversity +
    POLICY.wReliability * reliability -
    POLICY.wCost * cost;

  return {
    ...exp,
    score,
    factors: { knowledge, diversity, reliability, cost }
  };
}

/**
 * [Phase2] selection_delta + decision_margin 계산 (관측용)
 *  - 선택은 이미 score로 끝난 후, 기록용으로만 사용
 */
function buildSelectionMetrics(scoredExperiments, bestExperiment) {
  const scoreDiff = {};
  for (const exp of scoredExperiments) {
    if (exp.id === bestExperiment.id) continue;
    scoreDiff[exp.id] = Number((bestExperiment.score - exp.score).toFixed(6));
  }

  const sorted = [...scoredExperiments].sort((a, b) => b.score - a.score);
  const top1 = sorted[0] || null;
  const top2 = sorted[1] || null;

  let top1VsTop2 = null;
  let top1VsAvg = null;

  if (top1 && top2) {
    top1VsTop2 = Number((top1.score - top2.score).toFixed(6));
  }

  if (top1) {
    const avg =
      scoredExperiments.reduce((sum, e) => sum + e.score, 0) /
      scoredExperiments.length;
    top1VsAvg = Number((top1.score - avg).toFixed(6));
  }

  return {
    selection_delta: {
      score_diff: scoreDiff
    },
    decision_margin: {
      top1_vs_top2: top1VsTop2,
      top1_vs_avg: top1VsAvg
    }
  };
}

/**
 * [Phase2] shadow_memory 객체 생성 (기록/관측 전용)
 */
function buildShadowMemory(state, candidates, scored, best, metrics) {
  return {
    candidates: candidates.map((c) => ({
      id: c.id,
      label: c.title
    })),
    selected: best.id,
    selection_delta: metrics.selection_delta,
    decision_margin: metrics.decision_margin,
    baseline_anchor: null, // Phase2 전체에서 항상 null
    feature_vector: {
      entropy: null,
      latency: null,
      size: null,
      noise: null
    },
    loser_analysis: [],
    timestamp: state.timestamp
  };
}

/**
 * 4) 실험 실행 (더미 모델 실행 부분)
 */
async function runExperiment(exp, state) {
  const resultText = `실험 [${exp.title}] 을(를) ${state.date}에 수행한 더미 결과입니다.`;
  const success = true;

  return {
    success,
    output: resultText,
    notes: '탐구적 연구자형 에이전트가 자동으로 실행한 실험입니다.',
    error: null
  };
}

/**
 * 5) 리포트 객체 생성
 */
function buildReport(state, scoredExp, runResult) {
  return {
    timestamp: state.timestamp,
    date: state.date,
    experiment: {
      id: scoredExp.id,
      title: scoredExp.title,
      description: scoredExp.description
    },
    policy: {
      weights: POLICY,
      factors: scoredExp.factors
    },
    result: {
      success: runResult.success,
      output: runResult.output,
      notes: runResult.notes,
      error: runResult.error
    }
  };
}

/**
 * 6) BTFS 업로드 (지금은 더미 CID 반환)
 */
async function uploadToBtfsDummy(report) {
  const cid = `cid-${report.date}-${report.experiment.id}-${Date.now()}`;
  console.log('⚠️ [더미] BTFS 업로드 대신 가짜 CID 사용:', cid);
  return cid;
}

/**
 * 7) BudgetVault를 통해 ReceiptBook.recordReceipt 호출
 */
async function recordReceiptViaVault(cid, metaJson) {
  const data = receiptBookIface.encodeFunctionData('recordReceipt', [
    cid,
    metaJson
  ]);

  console.log('Vault.exec 호출 중...');

  const tx = await vault.exec(RECEIPTBOOK_ADDRESS, data, 0);
  console.log('Vault.exec tx:', tx.hash);
  await tx.wait();
  console.log('✅ ReceiptBook.recordReceipt 실행 완료 (Vault 경유)');

  // [선택] txHash를 반환하면 SUMMARY_LOG에 포함 가능
  return tx.hash;
}

/**
 * 메인 루프: “하루 한 번 돌리는” 탐구적 연구자형 루틴 (Phase2 확장 버전)
 */
async function main() {
  console.log('🚀 탐구적 연구자형 에이전트 하루 루프 시작 (Phase2)');

  const state = getTodayState();

  // 1) 실험 후보 생성
  const candidates = generateCandidateExperiments(state);
  console.log(`실험 후보 ${candidates.length}개 생성`);

  // 2) 각 후보 점수 계산
  const scored = candidates.map(scoreExperiment);
  scored.forEach((exp) => {
    console.log(
      ` - ${exp.id} (${exp.title}): score=${exp.score.toFixed(3)}, factors=`,
      exp.factors
    );
  });

  // 3) 최고 점수 실험 선택 (여전히 score 기반으로만 선택)
  const best = scored.reduce((a, b) => (a.score > b.score ? a : b));
  console.log(
    `\n🎯 선택된 실험: ${best.id} (${best.title}), score=${best.score.toFixed(
      3
    )}\n`
  );

  // [Phase2] selection_delta + decision_margin 계산 (관측용)
  const selectionMetrics = buildSelectionMetrics(scored, best);

  // 4) 실험 실행
  const runResult = await runExperiment(best, state);
  console.log('실험 실행 결과:', runResult);

  // 5) 리포트 생성
  const report = buildReport(state, best, runResult);
  const metaJson = JSON.stringify({
    experimentId: report.experiment.id,
    title: report.experiment.title,
    date: report.date,
    success: report.result.success
  });

  // 6) BTFS 업로드(더미) → CID 획득
  const cid = await uploadToBtfsDummy(report);

  // 7) Vault를 통해 ReceiptBook에 기록
  const txHash = await recordReceiptViaVault(cid, metaJson);

  console.log('\n✅ 하루 루프 완료');

  // [Phase2] shadow_memory 객체 생성
  const shadowMemory = buildShadowMemory(
    state,
    candidates,
    scored,
    best,
    selectionMetrics
  );

  // 🔻 SUMMARY_LOG: 1단계와 동일 패턴 유지
  const summary = {
    date: state.timestamp,
    experimentId: best.id,
    title: best.title,
    score: best.score,
    cid,
    txHash,
    success: runResult.success
  };
  console.log('SUMMARY_LOG ' + JSON.stringify(summary));

  // 🔻 SHADOW_MEMORY_LOG: Phase2 전용 관측 로그
  console.log('SHADOW_MEMORY_LOG ' + JSON.stringify(shadowMemory));
}

// 최상위 에러 처리
main().catch((err) => {
  console.error('❌ 에이전트 루프 중 오류 발생:', err);
  process.exit(1);
});
