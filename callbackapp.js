const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// 加入 body parser 中介軟體
app.use(express.json());        // 解析 JSON 格式
app.use(express.text());        // 解析純文字，例如 "123"
app.use(express.urlencoded({ extended: true })); // 解析表單格式

app.get('/callback',(req,res)=>{
      res.send("Hello callback! ");
})

app.post('/callback',(req,res)=>{
const timenow = Date.now()
console.log(`=====已收到資料，時間戳：${timenow}=====`)
console.log(req.body)
console.log(`=====資料結束 ${timenow}=====`)
res.send("1|OK")
})
app.listen(port,()=>{
  console.log(`伺服器已啟動於 port ${port}`)
  console.log(`環境：${process.env.PORT ? 'Render 平台' : '本機開發'}`)
})