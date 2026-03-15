const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// public配下を静的配信
app.use(express.static(path.join(__dirname, "public")));

// ルートへのアクセスをsyun001にリダイレクト
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "syun001", "index.html"));
});

// 動作確認用
app.get("/health", (_req, res) => res.status(200).send("ok"));

app.listen(PORT, () => console.log(`listening on ${PORT}`));
