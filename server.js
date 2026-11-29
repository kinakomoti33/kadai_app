const express = require('express');
const app = express();

const PORT = process.env.PORT || 8000;

// データを受け取るための設定
app.use(express.json());

// publicフォルダのファイルを表示する
app.use(express.static('public'));

// 記録を保存する場所
let records = [];

// 記録を取得する
app.get('/api/records', (req, res) => {
  res.json(records);
});

// 新しい記録を追加する
app.post('/api/records', (req, res) => {
  const text = req.body.text;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: '内容を入力してください' });
  }

  records.push(text.trim());

  res.status(201).json({ message: '記録しました！' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});