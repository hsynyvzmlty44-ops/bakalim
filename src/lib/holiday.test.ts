import test from "node:test";
import assert from "node:assert/strict";
import { GIFT_OPENS_AT, giftCountdown, HOLIDAY_LETTER } from "./holiday";
test("gift unlocks exactly at 25 December 18:00 Türkiye time",()=>{
 assert.equal(GIFT_OPENS_AT,Date.parse("2026-12-25T15:00:00Z"));
 assert.deepEqual(giftCountdown(GIFT_OPENS_AT-1000),{ready:false,values:[0,0,0,1]});
 assert.deepEqual(giftCountdown(GIFT_OPENS_AT),{ready:true,values:[0,0,0,0]});
 assert.deepEqual(giftCountdown(GIFT_OPENS_AT+1000),{ready:true,values:[0,0,0,0]});
 assert.deepEqual(giftCountdown(GIFT_OPENS_AT-90061000).values,[1,1,1,1]);
 assert.ok(HOLIDAY_LETTER.startsWith("Yavrum Onuncu ayımıza"));
 assert.ok(HOLIDAY_LETTER.endsWith("iyi ki hayatımdasın."));
});
