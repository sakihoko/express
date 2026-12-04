var express = require(express );
var router = express.Router();
/レスポンスのテータ（ノート全件
const responseObjectDataAll = /
textObject1 : {
id: 1,
title：ノート1のタイトルです、Subritle：ソート1のサブタイトルです。
bodyText： ノート1の本文です
textObject2 : {
Htte：リート2のタイトルです。
subritle：リート2のサブタイトルです。
bodyText： ノート2の本文です
/**
*メモを全件取得するAPI
* @returns ｛Object［］｝ data
* @returns {number} data.id - ID
* @returns {string} data.title - 41 kL
* @returns ｛string｝ data.text-内容
*/
router.get(/, function (req, res, next) ≤
11全件取得して返す
res.json (responseObjectDataAll);
module.exports = router;