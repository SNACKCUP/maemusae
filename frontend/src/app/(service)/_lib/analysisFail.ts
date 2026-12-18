// 분석·다시 분류 실패 이유 (서버 error_code) → 화면 문구. 요구사항 화면과 작업대(Workspace)가 같이 쓴다

// 다시 시도하면 될 수 있는 오류. 그 밖의 코드는 기본 문구
const FAIL_TEXT: Record<string, string> = {
  LLM_TIMEOUT: "AI 응답이 너무 늦어 멈췄어요.",
  LLM_PROVIDER_ERROR: "AI 서비스에 연결하지 못했어요.",
  LLM_RATE_LIMITED: "AI 요청이 몰려 멈췄어요.",
  LLM_BAD_OUTPUT: "AI 답을 읽지 못했어요.",
  ANALYSIS_INTERRUPTED: "서버가 다시 시작되어 분석이 멈췄어요.",
};
// 다시 시도해도 같은 결과인 설정 문제 (서버 운영자가 고쳐야 함). "잠시 후 다시 시도" 를 붙이지 않는다
const SETUP_FAIL_TEXT: Record<string, string> = {
  LLM_NOT_CONFIGURED: "AI 키가 설정되지 않아 분석할 수 없어요. 관리자에게 문의해 주세요.",
  LLM_AUTH_FAILED: "AI 키가 올바르지 않아 분석할 수 없어요. 관리자에게 문의해 주세요.",
  LLM_QUOTA_EXCEEDED: "AI 사용 한도를 모두 써서 분석할 수 없어요. 관리자에게 문의해 주세요.",
  // 개인 AI 키로 돌 때 (마이페이지에서 고칠 수 있음)
  MMS_AI_KEY_REQUIRED: "AI 키가 없어 분석할 수 없어요. 마이페이지에서 내 AI 키를 등록해 주세요.",
  MMS_AI_KEY_INVALID: "내 AI 키가 올바르지 않아 분석할 수 없어요. 마이페이지에서 키를 확인해 주세요.",
  MMS_AI_KEY_QUOTA_EXCEEDED: "내 AI 키의 사용 한도를 모두 써서 분석할 수 없어요. 공급자 사이트에서 한도를 확인해 주세요.",
};

/** 다시 시도해도 소용없는 설정 문제인지 (알림을 닫을 때까지 남긴다) */
export const isSetupFail = (code: string | null) => !!code && code in SETUP_FAIL_TEXT;

export const failText = (code: string | null) =>
  (code && SETUP_FAIL_TEXT[code]) || `${(code && FAIL_TEXT[code]) || "분석하지 못했어요."} 잠시 후 다시 시도해 주세요.`;
