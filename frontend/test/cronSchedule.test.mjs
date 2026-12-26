import assert from "node:assert/strict";
import test from "node:test";
import { buildCronString, parseCronString } from "../src/utils/cronSchedule.ts";

test("daily schedules round-trip through cron expressions", () => {
	const state = parseCronString("5 3 * * *");
	assert.equal(state.type, "daily");
	assert.equal(state.time, "03:05");
	assert.equal(buildCronString(state), "5 3 * * *");
});

test("custom schedules preserve their expression", () => {
	const expression = "*/15 8-17 * * 1-5";
	const state = parseCronString(expression);
	assert.equal(state.type, "custom");
	assert.equal(buildCronString(state), expression);
});
