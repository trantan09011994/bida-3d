// Nhúng game (một file HTML tự đủ) vào app dưới dạng chuỗi JS để chạy offline.
// Dùng: node scripts/build-game.js [đường dẫn bida-3d.html]
const fs = require('fs');
const path = require('path');
const src = process.argv[2] || path.join(__dirname, '..', 'game-src', 'bida-3d.html');
const html = fs.readFileSync(src, 'utf8');
const out = path.join(__dirname, '..', 'assets', 'game.js');
fs.writeFileSync(out, '// Tạo bởi scripts/build-game.js, đừng sửa tay.\nexport default ' + JSON.stringify(html) + ';\n');
console.log('wrote', out, html.length, 'chars');
