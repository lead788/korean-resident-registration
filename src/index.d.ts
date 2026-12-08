export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestResidentRegistrationInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 용도 코드. 기본 01(본인확인용) */
	purposeCd?: string;
	/** 제출할 기관명. 기본 공란 */
	submitTarget?: string;
	/** 주민등록 주소지의 시도(예: 서울특별시) */
	sido: string;
	/** 주민등록 주소지의 시군구(예: 구로구) */
	sigungu: string;
	/** Y 이면 과거 주소 변동 이력을 포함한다. 기본 N */
	includeAddressHistory?: string;
	/** Y 이면 세대원 전체를 포함한다. 기본 Y */
	includeHousehold?: string;
}
/** 주민등록표등본 조회 요청 */
export function requestResidentRegistration(input: RequestResidentRegistrationInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetResidentRegistrationInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 주민등록표등본 결과 조회 */
export function getResidentRegistration(input: GetResidentRegistrationInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestResidentRegistrationChoInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 용도 코드. 기본 01(본인확인용) */
	purposeCd?: string;
	/** 제출할 기관명. 기본 공란 */
	submitTarget?: string;
	/** 주민등록 주소지의 시도(예: 서울특별시) */
	sido: string;
	/** 주민등록 주소지의 시군구(예: 구로구) */
	sigungu: string;
	/** Y 이면 과거 주소 변동 이력을 포함한다. 기본 N */
	includeAddressHistory?: string;
	/** Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N */
	includePersonalHistory?: string;
}
/** 주민등록표초본 조회 요청 */
export function requestResidentRegistrationCho(input: RequestResidentRegistrationChoInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetResidentRegistrationChoInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 주민등록표초본 결과 조회 */
export function getResidentRegistrationCho(input: GetResidentRegistrationChoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForResidentRegistration(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForResidentRegistrationCho(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestResidentRegistration(input: RequestResidentRegistrationInput, options?: ApickOptions): Promise<ApickResponse>;
	getResidentRegistration(input: GetResidentRegistrationInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestResidentRegistrationCho(input: RequestResidentRegistrationChoInput, options?: ApickOptions): Promise<ApickResponse>;
	getResidentRegistrationCho(input: GetResidentRegistrationChoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForResidentRegistration(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForResidentRegistrationCho(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestResidentRegistration;
export default main;
