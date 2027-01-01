// Máy mô phỏng của bài 3 và các ví dụ.
const H1=n=>n.toString(16).toUpperCase(), hex=n=>(n&255).toString(16).toUpperCase().padStart(2,'0');
const ror=(v,k)=>{k&=7;return((v>>k)|(v<<(8-k)))&255};
// "00: 20 05" mỗi dòng một đoạn ô nhớ; dòng không có địa chỉ thì nối tiếp dòng trước
function parseMem(text){const m=new Uint8Array(256),set=[];let at=0,err='';
  text.split('\n').forEach((line,i)=>{if(!line.trim())return;
    const g=line.match(/^\s*(?:([0-9a-f]{1,2})\s*:)?([0-9a-f\s]*)$/i),t=g&&g[2].replace(/\s/g,'');
    if(!g||t.length%2){err=err||`Dòng ${i+1} chưa đúng. Viết theo mẫu “00: 20 05 21 03”, mỗi ô nhớ là 2 chữ số hex.`;return}
    if(g[1])at=parseInt(g[1],16);
    (t.match(/../g)||[]).forEach(h=>{m[at&255]=parseInt(h,16);set.push(at&255);at++})});
  return{m,set,err}}
function newMachine(text,pc){const p=parseMem(text);return{m:p.m,set:p.set,err:p.err,r:new Uint8Array(16),pc:pc&255,ir:'',halt:0,chR:-1,chM:-1,log:[]}}
function say(a,b){const op=a>>4,r=H1(a&15),s=H1(b>>4),t=H1(b&15),x=hex(b);
  return [,`Nạp nội dung ô nhớ ${x} vào R${r}`,`Nạp giá trị ${x} vào R${r}`,`Ghi R${r} vào ô nhớ ${x}`,`Chép R${s} sang R${t}`,`R${r} = R${s} + R${t} (bù 2)`,`R${r} = R${s} + R${t} (chấm động)`,`R${r} = R${s} OR R${t}`,`R${r} = R${s} AND R${t}`,`R${r} = R${s} XOR R${t}`,`Xoay phải R${r} đi ${b&15} bit`,r==='0'?`Luôn nhảy tới ô ${x}`:`Nhảy tới ô ${x} nếu R${r} = R0`,'Dừng chương trình'][op]||'Lệnh không hợp lệ'}
function exec(M){if(M.halt)return;const at=M.pc,a=M.m[at],b=M.m[(at+1)&255],R=M.r,op=a>>4,r=a&15,s=b>>4,t=b&15;
  M.ir=hex(a)+hex(b);M.pc=(at+2)&255;M.chR=M.chM=-1;let out='';
  const set=(i,v)=>{R[i]=v;M.chR=i;out=`R${H1(i)} = ${hex(R[i])}`};
  if(op===1)set(r,M.m[b]);else if(op===2)set(r,b);else if(op===3){M.m[b]=R[r];M.chM=b;out=`ô ${hex(b)} = ${hex(R[r])}`}
  else if(op===4)set(t,R[s]);else if(op===5)set(r,R[s]+R[t]);else if(op===7)set(r,R[s]|R[t]);else if(op===8)set(r,R[s]&R[t]);else if(op===9)set(r,R[s]^R[t]);
  else if(op===10)set(r,ror(R[r],t));
  else if(op===11){if(R[r]===R[0]){M.pc=b;out='bằng nhau, nhảy tới '+hex(b)}else out='khác nhau, không nhảy'}
  else if(op===12){M.halt=1;out='máy dừng'}
  else{M.halt=2;out=op===6?'cộng chấm động chưa được mô phỏng, máy dừng':'không hiểu lệnh, máy dừng'}
  M.log.push([hex(at),M.ir,say(a,b),out])}
// các địa chỉ bắt đầu lệnh mà chương trình có thể chạy tới
function reach(m,pc){const seen=new Set(),q=[pc];while(q.length){const p=q.pop()&255;if(seen.has(p))continue;seen.add(p);const op=m[p]>>4,r=m[p]&15;
  if(op===11)q.push(m[(p+1)&255]);if(op>0&&op<12&&!(op===11&&r===0))q.push(p+2)}return[...seen].sort((a,b)=>a-b)}

// g: nhóm, t: tên, d: chương trình làm gì, c: ô nhớ, pc, ask: câu đố, want: chỗ xem kết quả và giá trị
const EX=[
{g:'Cơ bản',t:'Cộng hai số',d:'Đặt 05 và 03 vào hai thanh ghi rồi cộng lại.',c:'00: 20 05 21 03 52 01 C0 00',pc:0,ask:'R2 bằng bao nhiêu khi máy dừng?',want:['R2','08']},
{g:'Cơ bản',t:'Lệnh 1 khác lệnh 2',d:'Cùng số 08, nhưng lệnh 1 lấy nội dung ô nhớ 08, còn lệnh 2 lấy chính giá trị 08.',c:'00: 10 08 21 08 C0 00\n08: 7F',pc:0,ask:'R0 và R1 khác nhau thế nào?',want:['R0','7F','R1','08']},
{g:'Cơ bản',t:'Cộng hai ô nhớ',d:'Chương trình trong slide: cộng ô 6C với ô 6D, ghi tổng vào ô 6E. Hai số 05 và 03 là số mẫu.',c:'A0: 15 6C 16 6D 50 56 30 6E C0 00\n6C: 05 03',pc:0xA0,ask:'Ô 6E chứa gì khi máy dừng?',want:['6E','08']},
{g:'Cơ bản',t:'Đổi chỗ hai ô nhớ',d:'Nạp cả hai ô vào thanh ghi rồi ghi chéo lại.',c:'00: 10 20 11 21 30 21 31 20 C0 00\n20: AA BB',pc:0,ask:'Ô 20 và 21 chứa gì khi máy dừng?',want:['20','BB','21','AA']},
{g:'Cơ bản',t:'Chép thanh ghi',d:'Lệnh 40RS chép từ R sang S, không phải ngược lại.',c:'00: 21 B5 22 F0 40 12 C0 00',pc:0,ask:'Sau lệnh 4012, R1 và R2 chứa gì?',want:['R1','B5','R2','B5']},
{g:'Cơ bản',t:'Trừ bằng bù 2',d:'Máy không có lệnh trừ. Muốn tính 9 − 5: đảo bit số 5, cộng 1, rồi cộng với 9.',c:'00: 20 09 21 05 22 FF 91 12\n08: 23 01 51 13 54 01 C0 00',pc:0,ask:'R4 = 9 − 5 bằng bao nhiêu?',want:['R4','04']},
{g:'Cơ bản',t:'Tràn số (overflow)',d:'7F là 127, số lớn nhất của 8 bit có dấu. Cộng thêm 1 thì sao?',c:'00: 20 7F 21 01 52 01 C0 00',pc:0,ask:'R2 là mẫu nào, và đó là số mấy ở dạng bù 2?',want:['R2','80'],note:'80 là 10000000, tức −128 ở dạng bù 2. Kết quả sai vì tràn số.'},
{g:'Xử lý bit',t:'Tắt 4 bit trên',d:'AND với mặt nạ 0F: bit mặt nạ 0 thì tắt, bit 1 thì giữ.',c:'00: 20 B7 21 0F 82 01 C0 00',pc:0,ask:'R2 còn lại gì?',want:['R2','07']},
{g:'Xử lý bit',t:'Bật 4 bit trên',d:'OR với mặt nạ F0: bit mặt nạ 1 thì bật, bit 0 thì giữ.',c:'00: 20 07 21 F0 72 01 C0 00',pc:0,ask:'R2 bằng bao nhiêu?',want:['R2','F7']},
{g:'Xử lý bit',t:'Đảo toàn bộ bit',d:'XOR với FF đảo cả 8 bit.',c:'00: 20 AA 21 FF 92 01 C0 00',pc:0,ask:'AA sau khi đảo bit là gì?',want:['R2','55']},
{g:'Xử lý bit',t:'Xóa thanh ghi bằng XOR',d:'XOR một thanh ghi với chính nó luôn cho 00.',c:'00: 25 C7 95 55 C0 00',pc:0,ask:'R5 chứa gì khi máy dừng?',want:['R5','00']},
{g:'Xử lý bit',t:'Xoay phải 2 bit',d:'Hai bit bên phải rơi ra và quay về đầu bên trái.',c:'00: 21 F1 A1 02 C0 00',pc:0,ask:'11110001 xoay phải 2 bit thành gì?',want:['R1','7C']},
{g:'Xử lý bit',t:'Xoay trái 3 bit',d:'Máy chỉ có xoay phải. Xoay trái 3 bằng xoay phải 8 − 3 = 5.',c:'00: 20 17 A0 05 C0 00',pc:0,ask:'00010111 xoay trái 3 bit thành gì?',want:['R0','B8']},
{g:'Xử lý bit',t:'Nhân 2 bằng cách xoay',d:'Khi bit trái nhất là 0, xoay trái 1 bit (xoay phải 7) chính là nhân 2. 2D là 45.',c:'00: 20 2D A0 07 C0 00',pc:0,ask:'R0 bằng bao nhiêu (45 × 2 = 90)?',want:['R0','5A']},
{g:'Xử lý bit',t:'Tách hai chữ số hex',d:'Tách C7 ở ô 20 thành 0C (ghi vào ô 21) và 07 (ghi vào ô 22).',c:'00: 10 20 21 0F 82 01 32 22\n08: A0 04 82 01 32 21 C0 00\n20: C7',pc:0,ask:'Ô 21 và 22 chứa gì?',want:['21','0C','22','07']},
{g:'Nhảy và lặp',t:'So sánh hai ô nhớ',d:'Nếu ô 20 bằng ô 21 thì ghi 01 vào ô 22, ngược lại ghi 00. Thử sửa ô 21 thành số khác rồi chạy lại.',c:'00: 10 20 11 21 22 00 B1 0A\n08: B0 0C 22 01 32 22 C0 00\n20: 3C 3C',pc:0,ask:'Ô 22 chứa gì?',want:['22','01']},
{g:'Nhảy và lặp',t:'Kiểm tra chẵn lẻ',d:'Số lẻ có bit phải nhất là 1. Giữ lại bit đó của ô 20 và ghi vào ô 21: 01 là lẻ, 00 là chẵn.',c:'00: 11 20 22 01 83 12 33 21 C0 00\n20: 2B',pc:0,ask:'2B (43) là chẵn hay lẻ?',want:['21','01']},
{g:'Nhảy và lặp',t:'Đếm đến 5',d:'R1 tăng dần đến khi bằng R0. Lệnh B006 luôn nhảy nên tạo thành vòng lặp.',c:'00: 20 05 21 00 22 01 51 12\n08: B1 0C B0 06 C0 00',pc:0,ask:'R1 bằng bao nhiêu khi thoát vòng lặp?',want:['R1','05']},
{g:'Nhảy và lặp',t:'Tổng 1 + 2 + 3 + 4 + 5',d:'R1 là biến đếm, R2 là tổng. Kết quả ghi vào ô 40.',c:'00: 20 05 21 00 22 00 23 01\n08: 51 13 52 21 B1 10 B0 08\n10: 32 40 C0 00',pc:0,ask:'Ô 40 chứa gì (viết ở hệ 16)?',want:['40','0F'],note:'0F ở hệ 16 là 15 ở hệ 10.'},
{g:'Nhảy và lặp',t:'Nhân 6 × 4',d:'Máy không có lệnh nhân, nên cộng số 6 bốn lần.',c:'00: 20 04 21 00 22 00 23 01 24 06\n0A: 52 24 51 13 B1 12 B0 0A\n12: 32 40 C0 00',pc:0,ask:'Ô 40 chứa gì (viết ở hệ 16)?',want:['40','18'],note:'18 ở hệ 16 là 24 ở hệ 10.'},
{g:'Nhảy và lặp',t:'Chương trình tự sửa mình',d:'Lệnh 3007 ghi đè ô 07, tức là sửa nửa sau của lệnh ở ô 06 trước khi nó được chạy.',c:'00: 20 41 30 07 26 00 25 00 C0 00',pc:0,ask:'R5 chứa 00 hay 41?',want:['R5','41'],note:'Lệnh 2500 đã bị sửa thành 2541 trước khi chạy. Được vậy vì chương trình và dữ liệu nằm chung trong bộ nhớ.'},
{g:'Bài của thầy',t:'Bài tập, câu 2',d:'Chương trình trong file Bài tập, bắt đầu từ ô 01.',c:'01: 20 35 22 15 50 20 11 0F A1 03 B1 05\n0D: C0 00 52 A0 B0 06 C0 00 FF',pc:1,ask:'R0, R1, R2 chứa gì khi máy dừng?',want:['R0','5F','R1','4A','R2','15'],note:'Lần đầu R1 = R0 = 4A nên nhảy về ô 05, cộng thêm lần nữa. Lần sau không bằng nên dừng.'},
{g:'Bài của thầy',t:'Bài tập, câu 3',d:'Nhập hai ô A0, A1 từ bàn phím (ô 11), xoay và che bit, cộng lại rồi in ra màn hình (ô 13). Phím mẫu là 5A. Đây là một cách giải gợi ý.',c:'20: 11 11 31 A0 11 11 31 A1\n28: 11 A0 A1 05 31 A0\n2E: 11 A0 A1 02 22 C7 81 12 31 A0\n38: 11 A1 22 03 81 12 91 12 31 A1\n42: 11 A0 12 A1 53 12 33 13 C0 00\n11: 5A',pc:0x20,ask:'Ô 13 (màn hình) hiện gì?',want:['13','85']},
{g:'Bài của thầy',t:'BaitapCCC, câu 11',d:'Để ý ô 02: nó vừa là dữ liệu cho lệnh đầu, vừa là một phần của lệnh thứ hai.',c:'00: 10 02 24 04 B4 0A C0 00\n08: C0 00 C0 00 C0 00',pc:0,ask:'R0, R4 và PC chứa gì khi máy dừng?',want:['R0','24','R4','04','PC','08']},
{g:'Bài của thầy',t:'BaitapCCC, câu 8',d:'E chứa AA, F chứa CC. Chạy lần lượt OR, AND, XOR.',c:'00: 2E AA 2F CC 7D EF 8D EF 9D EF C0 00',pc:0,ask:'R_D lần lượt là gì? Chạy từng lệnh để xem.',want:['RD','66'],note:'Lần lượt là EE (OR), 88 (AND), 66 (XOR).'},
{g:'Bài của thầy',t:'BaitapCCC, câu 9',d:'R0 = A5, R1 = A5, R2 = B7. Lệnh B2AA không nhảy, lệnh B1AA thì nhảy tới AA.',c:'00: 20 A5 21 A5 22 B7 B2 AA B1 AA C0 00\nAA: 23 01 C0 00',pc:0,ask:'Máy dừng khi PC bằng bao nhiêu?',want:['R3','01','PC','AE']}
];
EX.forEach(e=>e.ask=e.ask.replace('R_D','RD'));
