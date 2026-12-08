'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestResidentRegistration: { path: "/rest/req_resident_registration", method: "POST" },
	getResidentRegistration: { path: "/rest/get_resident_registration", method: "POST" },
	requestResidentRegistrationCho: { path: "/rest/req_resident_registration_cho", method: "POST" },
	getResidentRegistrationCho: { path: "/rest/get_resident_registration_cho", method: "POST" },
};

/** 주민등록표등본 조회 요청 */
function requestResidentRegistration(input, options) {
	return request(OPS.requestResidentRegistration, input, options);
}

/** 주민등록표등본 결과 조회 */
function getResidentRegistration(input, options) {
	return request(OPS.getResidentRegistration, input, options);
}

/** 주민등록표초본 조회 요청 */
function requestResidentRegistrationCho(input, options) {
	return request(OPS.requestResidentRegistrationCho, input, options);
}

/** 주민등록표초본 결과 조회 */
function getResidentRegistrationCho(input, options) {
	return request(OPS.getResidentRegistrationCho, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForResidentRegistration(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getResidentRegistration({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForResidentRegistrationCho(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getResidentRegistrationCho({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestResidentRegistration: bind(requestResidentRegistration),
		getResidentRegistration: bind(getResidentRegistration),
		requestResidentRegistrationCho: bind(requestResidentRegistrationCho),
		getResidentRegistrationCho: bind(getResidentRegistrationCho),
		waitForResidentRegistration: function (id, options) { return waitForResidentRegistration(id, Object.assign({}, base, options)); },
		waitForResidentRegistrationCho: function (id, options) { return waitForResidentRegistrationCho(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestResidentRegistration;
module.exports.default = requestResidentRegistration;
Object.assign(module.exports, { requestResidentRegistration, getResidentRegistration, requestResidentRegistrationCho, getResidentRegistrationCho, waitForResidentRegistration, waitForResidentRegistrationCho, createClient, ApickError });
