// Ngân hàng câu hỏi. Mỗi câu: [câu hỏi, ĐÁP ÁN ĐÚNG, sai, sai, sai, giải thích]. Trang tự xáo thứ tự đáp án.
// Kết quả đã lưu gắn với vị trí câu, nên chỉ thêm câu mới vào CUỐI mỗi danh sách.
// Phần tử thứ 7, nếu có, là mốc phút trong file ghi âm lời thầy.
const TOPICS = [
{ k:'b1', name:'Tổng quan máy tính và CNTT', short:'Tổng quan', src:'Bài 1', n:7, code:'PC', sum:`
<h3>Các mốc phải nhớ</h3>
<dl><dt>1641</dt><dd>Pascal: máy tính cơ học đầu tiên, chỉ <b>cộng</b>.</dd>
<dt>1671</dt><dd>Leibniz: cải tiến máy Pascal, làm được cộng, trừ, nhân, chia.</dd>
<dt>1833</dt><dd>Babbage: máy tính với <b>chương trình bên ngoài</b> trên thẻ đục lỗ.</dd>
<dt>1945</dt><dd>Von Neumann: chương trình <b>lưu trong máy</b>, thực thi tuần tự từng lệnh.</dd></dl>
<h3>Các thế hệ máy tính</h3>
<dl><dt>I, 1945–1959</dt><dd>Đèn chân không. ENIAC (30 tấn, 18 000 đèn, 1900 phép cộng/giây), UNIVAC.</dd>
<dt>II, 1960–1964</dt><dd>Bán dẫn, transistor. IBM 7090, Minsk. Ngôn ngữ COBOL, FORTRAN.</dd>
<dt>III, 1964–1970</dt><dd>Mạch tích hợp (IC). IBM 360.</dd>
<dt>IV, 1970–nay</dt><dd>LSI, VLSI. Intel 4004 (1971, 4 bit), 8008 (1972, 8 bit), 8086 (1978, 16 bit).</dd>
<dt>V, tương lai</dt><dd>Trí tuệ nhân tạo, giao tiếp bằng ngôn ngữ tự nhiên.</dd></dl>
<h3>Bốn cuộc cách mạng công nghiệp</h3>
<p>Hơi nước và sức nước → điện, sản xuất hàng loạt → điện tử và CNTT, tự động hóa → kết hợp thế giới vật lý, số và sinh học (AI, IoT, 3D, SMAC = Social, Mobile, Analytic, Cloud).</p>
<h3>Phân loại máy tính</h3>
<ul><li><b>Supercomputer</b>: hàng trăm đến hàng ngàn bộ xử lý; mô phỏng khí hậu, nổ hạt nhân.</li><li><b>Mainframe</b>: đa nhiệm, nhập/xuất mạnh; giao dịch tài chính, bảo hiểm.</li><li><b>Minicomputer</b>: nằm giữa mainframe và microcomputer.</li><li><b>Microcomputer</b>: desktop, laptop, handheld.</li></ul>
<h3>Phần cứng và phần mềm</h3>
<ul><li>CPU gồm CU, ALU, thanh ghi, bus, clock.</li><li><b>ROM</b> giữ chương trình hệ thống, không mất khi tắt điện. <b>RAM</b> lưu tạm, mất điện là mất dữ liệu.</li><li>Bộ nhớ ngoài: dung lượng lớn, tin cậy, rẻ, nhưng <b>chậm hơn</b> bộ nhớ trong. CD 700 MB, DVD tới 17 GB, Blu-ray 50 GB.</li><li>Phần mềm hệ thống (OS, mạng, quản trị CSDL, driver), phần mềm hỗ trợ phát triển (compiler, debugger, linker), phần mềm ứng dụng (làm việc, giải trí, tiện ích như antivirus, nén dữ liệu).</li></ul>
<h3>CNTT ở Việt Nam</h3>
<dl><dt>Trước 1975</dt><dd>Miền Nam dùng IBM 360 (1964–1975), miền Bắc dùng Minsk-22 (1968–1975).</dd>
<dt>1976</dt><dd>Viện Khoa học Tính toán và Điều khiển, sau là Viện CNTT.</dd><dt>1988</dt><dd>VAIP, Hội Tin học.</dd><dt>1995</dt><dd>Thành lập khoa CNTT, ĐH KHTN TP.HCM.</dd><dt>1997</dt><dd>Kết nối Internet.</dd><dt>2002</dt><dd>VINASA, Hiệp hội Phần mềm.</dd></dl>`,
q:[
["Ai chế tạo máy tính cơ học đầu tiên, chỉ làm được phép cộng?","Blaise Pascal","Gottfried Leibniz","Charles Babbage","John Von Neumann","Pascal, năm 1641. Leibniz cải tiến máy này năm 1671 để có thêm trừ, nhân, chia."],
["Đóng góp của Leibniz năm 1671 là gì?","Cải tiến máy của Pascal để cộng, trừ, nhân, chia","Đề xuất thẻ đục lỗ chứa chương trình","Đề xuất lưu chương trình trong bộ nhớ","Chế tạo máy tính dùng đèn chân không","Máy của Pascal chỉ cộng; Leibniz bổ sung ba phép còn lại."],
["Charles Babbage (1833) đề xuất điều gì?","Máy tính với chương trình bên ngoài trên thẻ đục lỗ","Chương trình lưu trong bộ nhớ máy tính","Máy tính cơ học chỉ làm phép cộng","Máy tính dùng mạch tích hợp","Babbage: external programs trên punched cards. Lưu chương trình bên trong máy là nguyên lý của Von Neumann."],
["Nguyên lý quan trọng Von Neumann đưa ra năm 1945 là gì?","Chương trình được lưu trong máy và các lệnh thực thi tuần tự","Chương trình nằm trên thẻ đục lỗ bên ngoài máy","Nhiều lệnh luôn được thực thi song song","Máy tính phải dùng transistor thay đèn chân không","Chương trình lưu trong bộ nhớ, mỗi lần thực thi một lệnh."],
["Thế hệ máy tính thứ nhất (1945–1959) dùng công nghệ gì?","Đèn chân không","Transistor","Mạch tích hợp IC","Mạch VLSI","Đại diện: ENIAC và UNIVAC."],
["Máy tính nào thuộc thế hệ thứ nhất?","ENIAC","IBM 360","IBM 7090","Minsk-2","IBM 7090 và Minsk-2 thuộc thế hệ II, IBM 360 thuộc thế hệ III."],
["Transistor bán dẫn là công nghệ đặc trưng của thế hệ máy tính nào?","Thế hệ II","Thế hệ I","Thế hệ III","Thế hệ IV","1960–1964, nhỏ hơn, rẻ hơn, ít tốn điện và ít tỏa nhiệt hơn đèn chân không."],
["Thế hệ máy tính thứ ba (1964–1970) dùng công nghệ gì?","Mạch tích hợp (IC)","Đèn chân không","Transistor rời","Mạch tích hợp cỡ rất lớn (VLSI)","Đại diện là IBM 360. LSI và VLSI thuộc thế hệ IV."],
["COBOL và FORTRAN gắn với thế hệ máy tính nào trong bài giảng?","Thế hệ II","Thế hệ I","Thế hệ III","Thế hệ V","Slide liệt kê hai ngôn ngữ này ở thế hệ thứ hai."],
["Intel 4004 ra đời năm 1971 là bộ xử lý bao nhiêu bit?","4 bit","8 bit","16 bit","32 bit","4004 là 4 bit, 8008 (1972) là 8 bit, 8086 (1978) là 16 bit."],
["Đặc điểm nào thuộc về máy tính thế hệ thứ năm?","Giao tiếp với con người bằng ngôn ngữ tự nhiên","Dùng thẻ đục lỗ để nhập chương trình","Lần đầu dùng mạch tích hợp","Dùng transistor thay đèn chân không","Thế hệ V hướng tới AI: hiểu ngôn ngữ tự nhiên, học tri thức, biểu lộ cảm xúc."],
["Cách mạng công nghiệp lần thứ hai gắn liền với yếu tố nào?","Điện năng và sản xuất hàng loạt","Hơi nước và sức nước","Điện tử và CNTT để tự động hóa","Sự kết hợp vật lý, số và sinh học","Lần 1: hơi nước. Lần 2: điện. Lần 3: điện tử, CNTT. Lần 4: kết hợp vật lý, số, sinh học."],
["Chữ A trong SMAC (Social, Mobile, A, Cloud) là gì?","Analytic","Automation","Artificial","Application","Mạng xã hội, di động, phân tích dữ liệu lớn và điện toán đám mây."],
["Loại máy nào phù hợp nhất để mô phỏng biến đổi khí hậu toàn cầu hay vụ nổ hạt nhân?","Supercomputer","Mainframe","Minicomputer","Microcomputer","Siêu máy tính tích hợp hàng trăm đến hàng ngàn bộ xử lý."],
["Mainframe được thiết kế chủ yếu cho việc gì?","Đa nhiệm, nhập/xuất mạnh, như giao dịch tài chính","Mô phỏng nổ hạt nhân","Người dùng cá nhân tại nhà","Điều khiển thiết bị cầm tay","Mainframe tập trung xử lý dữ liệu lớn: tài chính, bảo hiểm."],
["Nhóm nào gồm ba loại microcomputer chính?","Desktop, laptop, handheld","Desktop, mainframe, laptop","Minicomputer, laptop, handheld","Server, desktop, supercomputer","Microcomputer là nhóm phù hợp với đa số người dùng."],
["Loại bộ nhớ nào vẫn giữ dữ liệu khi mất điện và chứa chương trình hệ thống?","ROM","RAM","Thanh ghi","DRAM","RAM (kể cả DRAM) và thanh ghi đều mất dữ liệu khi ngắt nguồn."],
["Nhược điểm của bộ nhớ ngoài so với bộ nhớ trong là gì?","Tốc độ truy cập chậm hơn","Dung lượng nhỏ hơn","Giá thành cao hơn","Độ tin cậy thấp hơn","Dung lượng lớn, tin cậy, giá thấp là ưu điểm; điểm yếu là tốc độ."],
["Thiết bị lưu trữ nào thuộc hệ thống từ (magnetic)?","Đĩa cứng (hard disk)","DVD","Blu-ray","Ổ SSD","Hệ từ: băng từ, đĩa mềm, đĩa cứng. CD, DVD, Blu-ray là hệ quang."],
["Dung lượng của một đĩa CD khoảng bao nhiêu?","700 MB","17 GB","50 GB","1,44 MB","DVD tới 17 GB, Blu-ray 50 GB."],
["So với đĩa cứng thông thường, SSD có đặc điểm nào?","Đọc ghi nhanh hơn, ít tốn điện, giá cao hơn","Đọc ghi chậm hơn nhưng rẻ hơn","Dùng tia laser để đọc dữ liệu","Dùng đĩa từ nhiều lớp","Theo slide: đọc nhanh gấp 3, ghi nhanh gấp 1,5, hợp thiết bị di động."],
["Thiết bị nào là thiết bị xuất (output)?","Máy chiếu","Máy quét","Máy đọc mã vạch","Bảng vẽ","Output: màn hình, máy chiếu, máy in, loa."],
["Thiết bị nhập chuẩn và thiết bị xuất chuẩn lần lượt là gì?","Bàn phím và màn hình","Chuột và máy in","Máy quét và loa","Màn hình và bàn phím","Slide gọi keyboard là standard input device, monitor là standard output device."],
["Thành phần nào là cầu nối giữa các thiết bị trong máy tính?","Mainboard (motherboard)","CPU","RAM","Card đồ họa","CPU, RAM, card, ổ đĩa đều gắn vào mainboard."],
["Driver là loại phần mềm gì?","Phần mềm hệ thống, điều khiển thiết bị ngoại vi","Phần mềm ứng dụng văn phòng","Phần mềm hỗ trợ lập trình","Phần mềm giải trí","Mỗi thiết bị có thể có nhiều driver ứng với các hệ điều hành khác nhau."],
["Phần mềm nào là phần mềm ứng dụng?","Microsoft Office","Linux","Driver máy in","Hệ quản trị cơ sở dữ liệu","Ba lựa chọn còn lại thuộc phần mềm hệ thống theo cách phân loại của slide."],
["Compiler, debugger, linker thuộc nhóm phần mềm nào?","Phần mềm hỗ trợ phát triển","Phần mềm ứng dụng","Phần mềm tiện ích","Trình điều khiển thiết bị","Nhóm này giúp tạo ra phần mềm khác, ví dụ Visual Studio, Eclipse."],
["Lấy dữ liệu ra từ các nguồn phi cấu trúc để xử lý hoặc lưu trữ tiếp gọi là gì?","Data extraction","Data visualization","Data transmission","Data security","Visualization là biểu diễn bằng hình ảnh, transmission là truyền tải."],
["Trước 1975, miền Bắc Việt Nam dùng hệ máy tính nào?","Minsk-22 của Liên Xô","IBM 360 của Mỹ","ENIAC của Mỹ","IBM 7090 của Mỹ","IBM 360 được dùng ở miền Nam (1964–1975)."],
["Việt Nam chính thức kết nối Internet năm nào?","1997","1988","1995","2002","1988 là VAIP, 1995 là khoa CNTT của trường, 2002 là VINASA."],
["VINASA, thành lập năm 2002, là tổ chức nào?","Hiệp hội Phần mềm Việt Nam","Hội Tin học Việt Nam","Viện Công nghệ thông tin","Trung tâm Internet Việt Nam","Hội Tin học Việt Nam là VAIP, thành lập năm 1988."],
["Khoa CNTT, Trường ĐH KHTN TP.HCM được thành lập năm nào?","1995","1976","1988","2002","Tiền thân là bộ môn khoa học máy tính thuộc khoa Toán; là một trong 7 khoa CNTT đầu tiên."],
["ENIAC được chế tạo chủ yếu phục vụ mục đích gì?","Quốc phòng, như tính toán đạn đạo","Giao dịch ngân hàng","Soạn thảo văn bản","Giải trí đa phương tiện","Slide: serves for defense purposes (ballistic, making atomic bombs)."],
["Máy nào tham gia dự án Mercury đưa phi hành gia Mỹ đầu tiên vào không gian?","IBM 7090","IBM 360","ENIAC","Minsk-22","IBM 7090 thuộc thế hệ II, đạt 2 triệu phép tính mỗi giây."],
["Intel 8086 (1978) là bộ xử lý bao nhiêu bit?","16 bit","4 bit","8 bit","32 bit","4004: 4 bit, 8008: 8 bit, 8086: 16 bit."],
["Cách mạng công nghiệp lần thứ ba gắn liền với yếu tố nào?","Điện tử và CNTT để tự động hóa sản xuất","Hơi nước và sức nước","Điện năng và sản xuất hàng loạt","Kết hợp vật lý, số và sinh học","Lần thứ tư mới là sự kết hợp vật lý, số và sinh học."],
["Phần mềm nào là phần mềm hệ thống?","Linux","Microsoft Office","World of Warcraft","Norton Antivirus","Office: làm việc, World of Warcraft: giải trí, Norton: tiện ích; cả ba là phần mềm ứng dụng."],
["Thiết bị lưu trữ nào ra đời đầu tiên, tốc độ chậm và thường dùng để sao lưu?","Băng từ (tape)","Đĩa mềm","Đĩa cứng","Ổ flash","Slide: The first storage device, slow speed, often used to back up data."],
["Dung lượng tối đa của đĩa DVD theo bài giảng là bao nhiêu?","17 GB","700 MB","4 TB","50 GB","CD 700 MB, Blu-ray 50 GB."],
["Các phím F1 đến F12 thuộc nhóm phím nào?","Function keys","Control keys","Navigation keys","Typing keys","Control: Ctrl, Alt, Esc. Navigation: mũi tên, Home, End."],
["IoT (Internet of Things) nghĩa là gì?","Mọi vật được kết nối với nhau qua Internet","Mạng nội bộ của một công ty","Công nghệ in 3D qua mạng","Mạng xã hội trên di động","Everything connected via the Internet."],
["CPU gồm những thành phần nào?","CU, ALU, thanh ghi, bus, clock","ROM, RAM, đĩa cứng","CU, màn hình, bàn phím","ALU, ổ SSD, card mạng","Theo slide CPU của bài 1."]
]},
{ k:'b2', name:'Lưu trữ dữ liệu và hệ đếm', short:'Dữ liệu, hệ đếm', src:'Bài 2', n:8, code:'01', sum:`
<h3>Bit, ô nhớ, đơn vị</h3>
<ul><li>Bit = 0 hoặc 1. Ô nhớ (cell) thường 8 bit = 1 byte. Địa chỉ đánh số liên tiếp <b>từ 0</b>.</li><li>MSB là bit trái nhất, LSB là bit phải nhất.</li><li>1 KB = 2<sup>10</sup> = 1024 byte, MB = 2<sup>20</sup>, GB = 2<sup>30</sup>, rồi TB, PB, EB.</li></ul>
<h3>Đổi cơ số</h3>
<ul><li><b>10 → 2</b>: chia 2 liên tiếp, đọc số dư <b>từ dưới lên</b>. Phần lẻ: nhân 2, đọc phần nguyên từ trên xuống. Ví dụ 21,125 = 10101.001.</li><li><b>10 → 16</b>: chia 16. Ví dụ 923 = 39B.</li><li><b>2 → 10</b>: cộng bit × 2<sup>vị trí</sup>. Ví dụ 101.101 = 4 + 1 + ½ + ⅛ = 5,625.</li><li><b>2 ↔ 16</b>: nhóm 4 bit từ phải sang. <b>2 ↔ 8</b>: nhóm 3 bit. Ví dụ 1010110111 = 1267 (hệ 8).</li></ul>
<h3>Số bù 2</h3>
<ul><li>Bit trái nhất là bit dấu, mang trọng số <b>âm</b>: −2<sup>n−1</sup>.</li><li>Đổi dấu: đảo mọi bit rồi cộng 1. Cách nhanh: chép từ phải sang đến hết bit 1 đầu tiên, đảo phần còn lại.</li><li>Miền giá trị n bit có dấu: −2<sup>n−1</sup> đến 2<sup>n−1</sup>−1. Không dấu: 0 đến 2<sup>n</sup>−1.</li><li>Cộng bù 2: cộng như thường, bỏ bit nhớ tràn ra ngoài.</li></ul>
<dl><dt>4 bit</dt><dd>−8 đến 7</dd><dt>6 bit</dt><dd>−32 đến 31</dd><dt>8 bit</dt><dd>−128 đến 127, không dấu 0 đến 255</dd><dt>16 bit</dt><dd>−32 768 đến 32 767, không dấu tới 65 535</dd></dl>
<h3>Dấu chấm động chính xác đơn (32 bit)</h3>
<p>1 bit dấu, 8 bit mũ (trừ 127), 23 bit định trị với số 1 ẩn phía trước. Bài tập của thầy: <code>1 10000001 11001000…</code> → mũ 129 − 127 = 2, giá trị −1.11001 × 2² = −111.001 = <b>−7,125</b>.</p>
<h3>Biểu diễn thông tin</h3>
<ul><li>ASCII 7 bit; ISO mở rộng 8 bit; Unicode 16 bit (UTF-8, UTF-16).</li><li>Overflow: giá trị quá lớn. Truncation: không biểu diễn được chính xác.</li><li>Ảnh: bitmap (pixel, RGB) hoặc vector (co giãn tốt: TrueType, PostScript). Âm thanh: lấy mẫu (sampling) hoặc MIDI.</li></ul>
<p class="note">Tài liệu đổi cơ số có chỗ ghi 11111011 “= 5”. Kết quả đúng là −5.</p>`,
q:[
["Bit là viết tắt của cụm từ nào?","Binary Digit","Binary Integer","Basic Item","Byte Digit","Một bit nhận giá trị 0 hoặc 1."],
["Một ô nhớ (cell) điển hình của bộ nhớ chính có kích thước bao nhiêu?","8 bit","4 bit","16 bit","1 KB","8 bit = 1 byte."],
["Bit có trọng số cao nhất (MSB) nằm ở đâu trong ô nhớ?","Đầu bên trái","Đầu bên phải","Chính giữa","Tùy vào địa chỉ","MSB ở đầu trái (high-order end), LSB ở đầu phải."],
["Địa chỉ các ô nhớ trong bộ nhớ chính được đánh số thế nào?","Liên tiếp, bắt đầu từ 0","Liên tiếp, bắt đầu từ 1","Ngẫu nhiên khi khởi động","Theo nội dung ô nhớ","Đánh số liên tiếp nên các ô nhớ có thứ tự."],
["1 KB trong bài giảng bằng bao nhiêu byte?","1024","1000","1048","512","1 KB = 2<sup>10</sup> byte."],
["2<sup>30</sup> byte tương ứng với đơn vị nào?","Gigabyte","Megabyte","Terabyte","Kilobyte","KB = 2<sup>10</sup>, MB = 2<sup>20</sup>, GB = 2<sup>30</sup>, TB = 2<sup>40</sup>."],
["Bảng mã ASCII gốc dùng bao nhiêu bit cho một ký tự?","7","8","16","32","Các bản mở rộng của ISO dùng 8 bit."],
["Theo bài giảng, Unicode dùng mẫu bao nhiêu bit để biểu diễn các ký hiệu chính của các ngôn ngữ?","16","7","8","4","Slide ghi Unicode dùng mẫu 16 bit (UTF-8, UTF-16…)."],
["Hiện tượng overflow xảy ra khi nào?","Giá trị quá lớn, không biểu diễn được","Giá trị bị làm tròn phần lẻ","Bộ nhớ bị mất điện","Hai tiến trình chờ nhau","Mất phần lẻ do không biểu diễn được chính xác là truncation."],
["Một giá trị không thể biểu diễn chính xác nên bị mất một phần gọi là gì?","Truncation","Overflow","Masking","Rotation","Truncation: lỗi cắt cụt, thường gặp với số lẻ."],
["Kỹ thuật biểu diễn ảnh nào phóng to thu nhỏ mà không vỡ hình?","Vector","Bitmap","RGB","Sampling","TrueType và PostScript là ví dụ của kỹ thuật vector."],
["MIDI và sampling là các kỹ thuật biểu diễn loại dữ liệu nào?","Âm thanh","Hình ảnh","Văn bản","Số nguyên","Sampling lấy mẫu biên độ, MIDI mã hóa chỉ dẫn chơi nhạc."],
["Mẫu bit 1010 0011 viết ở hệ 16 là gì?","A3","B3","A2","3A","1010 = A, 0011 = 3."],
["Số hex 610A tương ứng mẫu bit nào?","0110 0001 0000 1010","0110 0001 0000 1011","0110 0000 0001 1010","1010 0000 0001 0110","6 = 0110, 1 = 0001, 0 = 0000, A = 1010."],
["Số thập phân 53 đổi sang nhị phân là gì?","110101","101101","110011","111001","32 + 16 + 4 + 1 = 53."],
["Số thập phân 27 đổi sang nhị phân là gì?","11011","10111","11101","11001","16 + 8 + 2 + 1 = 27."],
["Số nhị phân 100101 bằng bao nhiêu ở hệ 10?","37","41","35","69","32 + 4 + 1 = 37."],
["Số nhị phân 101.111 bằng bao nhiêu ở hệ 10?","5,875","5,7","5,75","6,875","4 + 1 + ½ + ¼ + ⅛ = 5,875."],
["Số nhị phân 110.011 bằng bao nhiêu ở hệ 10?","6,375","6,3","6,75","5,375","4 + 2 + ¼ + ⅛ = 6,375."],
["Số 21,125 ở hệ 10 đổi sang nhị phân là gì?","10101.001","10101.01","10110.001","11001.001","21 = 10101; 0,125 = 1/8 = .001."],
["Số 923 ở hệ 10 đổi sang hệ 16 là gì?","39B","3B9","B93","38B","923 = 3×256 + 9×16 + 11, và 11 là B."],
["Số nhị phân 1010110111 đổi sang hệ 8 là gì?","1267","2B7","5267","1257","Nhóm 3 bit từ phải: 001 010 110 111 = 1 2 6 7. (2B7 là hệ 16.)"],
["Kết quả phép cộng nhị phân 11.011 + 10.110 là gì?","110.001","101.001","110.101","111.001","3,375 + 2,75 = 6,125 = 110.001."],
["Kết quả phép cộng hệ 16: 82BA + B781 là gì?","13A3B","12A3B","13B3A","1393B","A+1 = B; B+8 = 19 = 13<sub>16</sub>, viết 3 nhớ 1; 2+7+1 = A; 8+B = 13<sub>16</sub>."],
["Kết quả phép trừ hệ 16: F121 − B781 là gì?","39A0","49A0","3AA0","39B0","1−1 = 0; 2−8 mượn 16 được A; 1−7−1 mượn được 9; F−B−1 = 3."],
["Chia nhị phân 11101 cho 101 được kết quả nào?","Thương 101, dư 100","Thương 110, dư 1","Thương 101, dư 10","Thương 100, dư 101","29 chia 5 được 5 dư 4."],
["Biểu diễn bù 2 của −6 bằng 4 bit là gì?","1010","1001","1110","0110","6 = 0110, đảo thành 1001, cộng 1 thành 1010."],
["Biểu diễn bù 2 của −17 bằng 8 bit là gì?","11101111","11101110","10010001","11110001","17 = 00010001, đảo thành 11101110, cộng 1."],
["Biểu diễn bù 2 của −1 bằng 8 bit là gì?","11111111","10000001","11111110","00000001","−1 luôn là toàn bit 1, với mọi độ dài."],
["Mẫu bù 2 năm bit 11010 có giá trị bao nhiêu?","−6","−10","26","−5","−16 + 8 + 2 = −6."],
["Mẫu bù 2 năm bit 10000 có giá trị bao nhiêu?","−16","16","0","−1","Chỉ có bit dấu, trọng số −2<sup>4</sup>."],
["Miền giá trị của số bù 2 sáu bit là gì?","−32 đến 31","−31 đến 32","−64 đến 63","0 đến 63","Từ −2<sup>5</sup> đến 2<sup>5</sup> − 1."],
["Số nguyên không dấu 16 bit có giá trị lớn nhất là bao nhiêu?","65 535","65 536","32 767","32 768","2<sup>16</sup> − 1. Số có dấu 16 bit lớn nhất là 32 767."],
["Trong hệ bù 2 bốn bit, cộng 0111 + 0101 cho ra mẫu nào và vì sao?","1100 (−4), do overflow","1100 (12), kết quả đúng","0100 (4), do bỏ bit nhớ","1011 (−5), do truncation","7 + 5 = 12 vượt quá 7, giá trị lớn nhất của 4 bit có dấu."],
["Số chấm động chính xác đơn 1 10000001 11001000000000000000000 bằng bao nhiêu?","−7,125","7,125","−3,5625","−14,25","Mũ 129 − 127 = 2; −1.11001 × 2² = −111.001 = −7,125."],
["Trong số chấm động chính xác đơn 32 bit, phần mũ chiếm bao nhiêu bit?","8","11","23","1","1 bit dấu, 8 bit mũ, 23 bit định trị."],
["RAM được gọi là “truy cập ngẫu nhiên” vì lý do nào?","Truy cập được từng ô nhớ dễ dàng theo thứ tự bất kỳ","Dữ liệu được ghi vào vị trí ngẫu nhiên","Nội dung khởi tạo là ngẫu nhiên","Chỉ đọc được theo thứ tự địa chỉ tăng dần","Individual cells can be easily accessed in any order."],
["Ô nhớ chứa 01011010. Bit có trọng số cao nhất và thấp nhất lần lượt là gì?","0 và 0","0 và 1","1 và 0","1 và 1","Bit trái nhất là 0, bit phải nhất cũng là 0."],
["3 MB bằng bao nhiêu byte?","3 × 1 048 576","3 × 1 000 000","3 × 1024","3 × 1 073 741 824","1 MB = 2<sup>20</sup> = 1 048 576 byte."],
["Số hex ABCD tương ứng mẫu bit nào?","1010 1011 1100 1101","1010 1100 1011 1101","1011 1010 1101 1100","1010 1011 1101 1100","A = 1010, B = 1011, C = 1100, D = 1101."],
["Số thập phân 13 đổi sang nhị phân là gì?","1101","1011","1110","1001","8 + 4 + 1 = 13."],
["Số nhị phân 0.101 bằng bao nhiêu ở hệ 10?","0,625","0,5","0,101","0,75","½ + ⅛ = 0,625."],
["Biểu diễn bù 2 của 13 bằng 8 bit là gì?","00001101","11110011","10001101","11110010","Số dương giữ nguyên dạng nhị phân, thêm 0 bên trái. 11110011 là −13."],
["Mẫu bù 2 năm bit 11100 có giá trị bao nhiêu?","−4","28","−12","−3","−16 + 8 + 4 = −4."],
["Miền giá trị của số nguyên có dấu 8 bit là gì?","−128 đến 127","−127 đến 128","0 đến 255","−256 đến 255","Từ −2<sup>7</sup> đến 2<sup>7</sup> − 1."],
["Trong hệ bù 2 bốn bit, (−3) + (−2) được tính thế nào?","1101 + 1110 = 1011","1011 + 1010 = 0101","1101 + 1101 = 1010","0011 + 0010 = 0101","Kết quả 1011 là −5; bit nhớ tràn ra ngoài được bỏ."],
["Kết quả phép nhân nhị phân 1011 × 10 là gì?","10110","1100","11011","101100","Nhân với 10 (tức 2) là thêm một số 0 vào bên phải: 11 × 2 = 22."],
["Số hex 15AF tương ứng mẫu bit nào?","0001 0101 1010 1111","0001 0101 1011 1111","0001 1010 0101 1111","0101 0001 1010 1111","Mỗi chữ số hex đổi thành đúng 4 bit."]
]},
{ k:'b3', name:'Xử lý dữ liệu và ngôn ngữ máy', short:'Ngôn ngữ máy', src:'Bài 3', n:8, code:'CPU', rec:'Ghi âm 1', thay:`<ul><li><b>PC thay đổi ở đâu?</b> Ở Fetch (luôn tăng 2) và ở Execute (khi lệnh nhảy đặt địa chỉ mới). <em>26:13</em></li><li><b>Sao tăng 2 mà không phải 1?</b> Một lệnh 16 bit, một ô nhớ 8 bit, nên một lệnh chiếm 2 ô. <em>16:08</em></li><li><b>Nhảy bằng cách nào?</b> Với B43C, nếu R4 = R0 thì đặt 3C vào PC. Không bằng thì chạy lệnh kế tiếp. <em>24:34</em></li><li><b>Ai làm việc gì?</b> CU lấy lệnh, giải mã, điều khiển. Phép cộng, OR, xoay thì giao cho ALU. <em>17:27</em></li><li><b>Muốn chạy chương trình ở A0</b> thì đặt A0 vào PC trước. <em>20:27</em></li><li>Lệnh 1 lấy <b>nội dung ô nhớ</b>, lệnh 2 lấy <b>chính giá trị</b>. <em>00:21</em></li></ul>`, sum:`
<h3>CPU</h3>
<ul><li><b>ALU</b>: cộng, trừ, so sánh, logic. <b>CU</b>: nạp, giải mã, thực thi.</li><li><b>Thanh ghi</b>: đa dụng và chuyên dụng; nhanh hơn RAM, không có địa chỉ số. <b>Bus</b>: đường truyền tín hiệu.</li><li><b>Program counter</b>: địa chỉ lệnh <b>kế tiếp</b>. <b>Instruction register</b>: lệnh <b>hiện tại</b>.</li><li>Chu kỳ máy: Fetch → Decode → Execute. PC tăng 2 ngay trong bước Fetch, vì mỗi lệnh chiếm 2 ô nhớ.</li><li><b>RISC</b>: ít lệnh, đơn giản, nhanh (PowerPC, ARM). <b>CISC</b>: nhiều lệnh, mạnh (Intel).</li><li>Ba nhóm lệnh: truyền dữ liệu, số học/logic, điều khiển.</li></ul>
<h3>Bảng lệnh (thuộc lòng)</h3>
<dl class="ops"><dt>1RXY</dt><dd>Nạp vào R <b>nội dung ô nhớ</b> XY</dd><dt>2RXY</dt><dd>Nạp vào R <b>giá trị</b> XY</dd><dt>3RXY</dt><dd>Ghi R vào ô nhớ XY</dd><dt>40RS</dt><dd>Chép R <b>sang</b> S</dd><dt>5RST</dt><dd>R = S + T, bù 2</dd><dt>6RST</dt><dd>R = S + T, chấm động</dd><dt>7RST</dt><dd>R = S OR T</dd><dt>8RST</dt><dd>R = S AND T</dd><dt>9RST</dt><dd>R = S XOR T</dd><dt>AR0X</dt><dd>Xoay <b>phải</b> R đi X bit</dd><dt>BRXY</dt><dd>Nhảy tới XY nếu R = thanh ghi 0</dd><dt>C000</dt><dd>Dừng</dd></dl>
<h3>Mặt nạ và dịch bit</h3>
<ul><li><b>AND</b> với 0 để <b>tắt</b> bit, <b>OR</b> với 1 để <b>bật</b> bit, <b>XOR</b> với 1 để <b>đảo</b> bit.</li><li>XOR một thanh ghi với chính nó cho 00.</li><li>Xoay trái k bit trên 8 bit = xoay phải 8 − k bit. Muốn xoay trái 3: dùng AR05.</li><li>Dịch logic điền 0. Dịch số học phải <b>giữ bit dấu</b>.</li></ul>
<h3>Lời giải gợi ý cho bài viết chương trình của thầy</h3>
<p>Bàn phím ở ô 11, màn hình ở ô 13. Mỗi dòng là một cách làm, có thể có cách khác.</p>
<dl class="ops"><dt>1111 31A0</dt><dd>Nhập A0. Lặp lại <code>1111 31A1</code> cho A1.</dd><dt>11A0 A105 31A0</dt><dd>Xoay trái A0 3 bit (xoay phải 5).</dd><dt>11A0 A102 22C7 8112 31A0</dt><dd>Xoay phải 2 bit, tắt 3 bit giữa. Với 8 bit, “3 bit giữa” không đối xứng; ở đây tắt bit 5, 4, 3 (mặt nạ 11000111).</dd><dt>11A1 2203 8112 9112 31A1</dt><dd>Giữ 2 bit dưới của A1 rồi đảo chúng.</dd><dt>11A0 12A1 5312 3313 C000</dt><dd>Cộng A0 với A1, xuất ra ô 13, dừng.</dd></dl>`,
q:[
["Thành phần nào KHÔNG nằm trong CPU?","Ô nhớ (memory cell)","Thanh ghi lệnh","Bộ đếm chương trình","Thanh ghi đa dụng","Ô nhớ thuộc bộ nhớ chính, nối với CPU qua bus."],
["Program counter chứa gì?","Địa chỉ của lệnh kế tiếp","Lệnh đang thực thi","Số lệnh đã chạy","Kết quả phép tính gần nhất","Lệnh đang thực thi nằm trong instruction register."],
["Instruction register chứa gì?","Lệnh hiện tại","Địa chỉ lệnh kế tiếp","Toán hạng của phép cộng","Địa chỉ ô nhớ cuối cùng","Địa chỉ lệnh kế tiếp nằm trong program counter."],
["Thứ tự đúng của chu kỳ máy là gì?","Fetch, Decode, Execute","Decode, Fetch, Execute","Fetch, Execute, Decode","Execute, Fetch, Decode","Nạp lệnh, giải mã, thực thi."],
["Bộ phận nào của CPU thực hiện phép cộng, trừ và so sánh?","ALU","Control unit","Bus","Program counter","Control unit lo việc nạp, giải mã và điều khiển thực thi."],
["Khẳng định nào về thanh ghi là đúng?","Truy cập nhanh hơn ô nhớ thông thường","Có địa chỉ số giống ô nhớ","Dùng để lưu trữ lâu dài","Nằm ngoài CPU","Thanh ghi được gọi bằng tên (A, X, R0), không phải địa chỉ số."],
["Đơn vị đo tốc độ CPU là gì?","MHz hoặc GHz","MB hoặc GB","Mbps","Pixel","Số chu kỳ mỗi giây."],
["Overclocking là gì?","Cho bộ xử lý chạy nhanh hơn thông số gốc","Gắn thêm nhân vào CPU","Tăng dung lượng RAM","Đồng bộ đồng hồ hệ thống qua mạng","A processor works at a faster speed than its original specification."],
["Đặc điểm của kiến trúc RISC là gì?","Ít lệnh, đơn giản, hiệu quả và nhanh","Nhiều lệnh, tiện lợi và mạnh","Không dùng thanh ghi","Chỉ có ở bộ xử lý Intel","Nhiều lệnh và mạnh là CISC, ví dụ Intel."],
["Bộ xử lý nào là ví dụ cho kiến trúc RISC?","ARM","Intel","UNIVAC","ENIAC","PowerPC và ARM là RISC; Intel là CISC theo slide."],
["Lệnh JUMP thuộc nhóm lệnh máy nào?","Control","Data transfer","Arithmetic/Logic","Input/Output","Nhóm control điều hướng việc thực thi chương trình."],
["Trong lệnh 35A7, chữ số 3 là gì?","Op-code","Operand","Địa chỉ ô nhớ","Số hiệu thanh ghi","Op-code 3 là STORE; 5 là thanh ghi, A7 là địa chỉ ô nhớ."],
["Lệnh 14A3 làm gì?","Nạp nội dung ô nhớ A3 vào thanh ghi 4","Nạp giá trị A3 vào thanh ghi 4","Ghi thanh ghi 4 vào ô nhớ A3","Chép thanh ghi A sang thanh ghi 3","Op-code 1: nạp từ ô nhớ. Nạp giá trị trực tiếp là op-code 2."],
["Lệnh 20A3 làm gì?","Đặt giá trị A3 vào thanh ghi 0","Nạp nội dung ô nhớ A3 vào thanh ghi 0","Ghi thanh ghi 0 vào ô nhớ A3","Xoay thanh ghi 0 đi 3 bit","Op-code 2 nạp chính giá trị XY."],
["Lệnh nào làm thay đổi nội dung một ô nhớ?","30AB","10AB","20AB","40AB","Chỉ op-code 3 (STORE) ghi xuống ô nhớ."],
["Lệnh nào đặt 00000000 vào thanh ghi A?","2A00","1A00","3A00","200A","2RXY: R = A, giá trị 00. Lệnh 1A00 nạp nội dung ô nhớ 00."],
["Lệnh nào đặt 00000000 vào thanh ghi 5?","9555","8555","25FF","15FF","XOR một giá trị với chính nó luôn bằng 0; AND với chính nó thì giữ nguyên."],
["Lệnh nào chắc chắn KHÔNG làm thay đổi thanh ghi 5?","A508","A503","1508","2508","Xoay 8 bit trên thanh ghi 8 bit trả về đúng mẫu ban đầu."],
["Lệnh nào xoay thanh ghi A sang PHẢI 3 bit?","AA03","AA05","AA08","AA01","AR0X xoay phải X bit. AA05 tương đương xoay trái 3 bit."],
["Muốn xoay TRÁI thanh ghi 4 đi 3 bit, dùng lệnh nào?","A405","A403","A408","A504","Xoay trái 3 = xoay phải 8 − 3 = 5."],
["Lệnh 40A4 làm gì?","Chép thanh ghi A sang thanh ghi 4","Chép thanh ghi 4 sang thanh ghi A","Nạp ô nhớ A4 vào thanh ghi 0","Đặt giá trị A4 vào thanh ghi 0","40RS: chép R sang S."],
["Lệnh 5726 làm gì?","Cộng bù 2 thanh ghi 2 và 6, kết quả vào thanh ghi 7","Cộng thanh ghi 7 và 2, kết quả vào thanh ghi 6","Cộng chấm động thanh ghi 2 và 6 vào thanh ghi 7","Nạp ô nhớ 26 vào thanh ghi 7","Op-code 5 là cộng bù 2, op-code 6 mới là chấm động."],
["Lệnh B43C làm gì?","Nhảy tới 3C nếu thanh ghi 4 bằng thanh ghi 0","Nhảy tới 3C nếu thanh ghi 4 bằng 0","Nhảy tới 43 nếu thanh ghi C bằng thanh ghi 0","Luôn nhảy tới 3C","So sánh với nội dung thanh ghi số 0, không phải với số 0."],
["10101010 AND 11110000 bằng bao nhiêu?","10100000","11111010","01011010","00001010","AND giữ 4 bit trên, tắt 4 bit dưới."],
["10101010 XOR 11110000 bằng bao nhiêu?","01011010","10100000","11111010","10100101","XOR với 1 thì đảo, với 0 thì giữ."],
["Thanh ghi E chứa AA, F chứa CC. Sau lệnh 7DEF, thanh ghi D chứa gì?","EE","88","66","76","7 là OR: 10101010 OR 11001100 = 11101110 = EE. AND cho 88, XOR cho 66."],
["Thanh ghi 0, 1, 2 lần lượt chứa A5, A5, B7. Lệnh nào KHÔNG nhảy tới AA?","B2AA","B1AA","B0AA","Cả ba lệnh đều nhảy","B7 khác A5 nên B2AA không nhảy. B0AA luôn nhảy vì so thanh ghi 0 với chính nó."],
["Thanh ghi 1 chứa F0. Sau lệnh A102, thanh ghi 1 chứa gì?","3C","C3","78","0F","11110000 xoay phải 2 bit thành 00111100 = 3C."],
["Ô nhớ từ 00: 10 02 24 04 B4 0A C0 00. Chạy từ PC = 00, khi dừng thanh ghi 0 chứa gì?","24","02","04","10","Lệnh 1002 nạp nội dung ô nhớ 02, tức 24."],
["Ô nhớ từ 00: 10 02 24 04 B4 0A C0 00. Chạy từ PC = 00, khi dừng PC bằng bao nhiêu?","08","06","0A","0C","R4 = 04 khác R0 = 24 nên không nhảy; lệnh C000 ở 06 được nạp, PC đã tăng thành 08."],
["Muốn tắt (đưa về 0) một số bit và giữ nguyên các bit khác, dùng phép nào?","AND với mặt nạ","OR với mặt nạ","XOR với mặt nạ","Dịch logic phải","Bit mặt nạ 0 thì tắt, bit 1 thì giữ."],
["Muốn đảo toàn bộ 8 bit của một mẫu, dùng phép nào?","XOR với 11111111","AND với 11111111","OR với 11111111","XOR với 00000000","XOR với 1 đảo bit: 10101010 thành 01010101."],
["Dịch số học sang phải 1 bit mẫu 10010111 cho kết quả nào?","11001011","01001011","00101110","11001010","Dịch số học phải giữ bit dấu 1. Dịch logic phải cho 01001011."],
["Dịch logic sang phải 1 bit mẫu 00010111 cho kết quả nào?","00001011","10001011","00101110","10010111","Điền 0 vào bên trái. 10001011 là kết quả của xoay phải."],
["Stored program concept nghĩa là gì?","Chương trình được mã hóa thành mẫu bit và lưu trong bộ nhớ chính","Chương trình chỉ lưu trên ổ cứng","Chương trình được hàn cứng vào CPU","Mỗi máy chỉ chạy một chương trình","Nhờ vậy có thể dễ dàng thay đổi chương trình cần chạy."],
["Mỗi lệnh của ngôn ngữ máy trong bài dài bao nhiêu và chiếm mấy ô nhớ?","16 bit, 2 ô nhớ","8 bit, 1 ô nhớ","32 bit, 4 ô nhớ","16 bit, 1 ô nhớ","4 chữ số hex = 16 bit = 2 byte."],
["Lệnh 166D làm gì?","Nạp nội dung ô nhớ 6D vào thanh ghi 6","Nạp giá trị 6D vào thanh ghi 6","Ghi thanh ghi 6 vào ô nhớ 6D","Nạp nội dung ô nhớ 66 vào thanh ghi D","1RXY: R = 6, XY = 6D."],
["Lệnh 306E làm gì?","Ghi thanh ghi 0 vào ô nhớ 6E","Nạp ô nhớ 6E vào thanh ghi 0","Nạp giá trị 6E vào thanh ghi 0","Ghi thanh ghi 6 vào ô nhớ 0E","3RXY: ghi R vào ô nhớ XY."],
["Lệnh nào dừng chương trình?","C000","B000","0000","A000","Op-code C là HALT."],
["Muốn bật (đưa lên 1) một số bit và giữ nguyên các bit khác, dùng phép nào?","OR với mặt nạ","AND với mặt nạ","XOR với mặt nạ","Xoay phải","OR với 1 luôn cho 1, OR với 0 thì giữ nguyên."],
["PC đang chứa A0. Ngay sau bước Fetch, PC chứa gì?","A2","A1","A0","156C","Mỗi lệnh chiếm 2 ô nhớ nên PC tăng 2."],
["Chạy chương trình 2005 2103 5201 C000. Khi dừng, thanh ghi 2 chứa gì?","08","05","03","53","R0 = 05, R1 = 03, lệnh 5201 đặt R2 = R0 + R1 = 08."],
["Chạy chương trình 2017 A005 C000. Khi dừng, thanh ghi 0 chứa gì?","B8","E2","17","71","00010111 xoay phải 5 (bằng xoay trái 3) thành 10111000 = B8."],
["Ba nhiệm vụ của control unit là gì?","Nạp, giải mã, thực thi lệnh","Cộng, trừ, so sánh","Nhập, xuất, lưu trữ","Bật, tắt, đảo bit","Fetch, decode, execute."],
["Lệnh nào LUÔN nhảy tới ô 3C, bất kể nội dung thanh ghi?","B03C","B13C","C03C","3C00","B03C so thanh ghi 0 với chính nó nên luôn bằng."],
["Bus trong máy tính là gì?","Đường truyền tín hiệu giữa các thành phần","Ô nhớ giữ kết quả phép tính","Chương trình điều khiển thiết bị","Bộ tạo xung nhịp","CPU và bộ nhớ chính nối với nhau qua bus."],
["CPU Quad Core có bao nhiêu nhân?","4","2","6","8","Dual 2, Triple 3, Quad 4, Hexa 6, Octa 8."],
["Khi chia hai giá trị trong bộ nhớ, vì sao cần một lệnh JUMP?","Để bỏ qua phép chia nếu số chia bằng 0","Để lặp lại phép chia nhiều lần","Để đổi chỗ số chia và số bị chia","Để nạp giá trị vào thanh ghi","Bước 3 của slide: nếu giá trị thứ hai bằng 0 thì nhảy tới bước dừng."],
["Thanh ghi PC có thể bị thay đổi ở những giai đoạn nào của chu kỳ máy?","Fetch và Execute","Chỉ Fetch","Chỉ Decode","Decode và Execute","Ở Fetch, PC luôn tăng 2. Ở Execute, lệnh JUMP có thể đặt địa chỉ mới vào PC.","Ghi âm 1, 26:13"],
["Khi chạy B43C mà thanh ghi 4 bằng thanh ghi 0, CPU làm gì để nhảy tới ô 3C?","Đặt 3C vào PC","Đặt 3C vào IR","Đặt 3C vào thanh ghi 4","Chép ô 3C vào thanh ghi 0","Lần Fetch sau sẽ lấy lệnh tại địa chỉ nằm trong PC.","Ghi âm 1, 24:34"],
["Vì sao sau khi lấy một lệnh, PC tăng 2 chứ không tăng 1?","Một lệnh dài 16 bit, chiếm 2 ô nhớ 8 bit","CPU chạy 2 lệnh cùng lúc","Mỗi ô nhớ chứa 2 lệnh","Ô nhớ lẻ không dùng được","Muốn trỏ tới lệnh kế tiếp thì phải qua 2 ô nhớ.","Ghi âm 1, 16:08"],
["Hai thanh ghi đặc biệt giúp CU điều khiển việc chạy chương trình là gì?","PC và IR","R0 và R1","RAM và ROM","ALU và bus","PC giữ địa chỉ lệnh kế tiếp, IR giữ lệnh hiện tại. Còn lại là thanh ghi đa dụng để chứa dữ liệu.","Ghi âm 1, 28:48"],
["Ngôn ngữ máy trong bài có bao nhiêu lệnh và chia thành mấy nhóm?","12 lệnh, 3 nhóm","16 lệnh, 4 nhóm","12 lệnh, 4 nhóm","8 lệnh, 2 nhóm","Op-code từ 1 đến C; ba nhóm là truyền dữ liệu, số học/logic, điều khiển.","Ghi âm 1, 10:36"],
["Khi lệnh là ADD, OR hoặc ROTATE, bộ phận nào thực hiện phép tính?","ALU","CU","PC","Bộ nhớ chính","CU nạp và giải mã lệnh, còn phép số học/logic thì giao cho ALU.","Ghi âm 1, 17:27"],
["Muốn CPU bắt đầu chạy chương trình nằm từ ô A0, phải làm gì trước?","Đặt A0 vào PC","Đặt A0 vào IR","Đặt 156C vào PC","Ghi A0 vào ô nhớ 00","PC giữ địa chỉ của lệnh sắp được lấy về.","Ghi âm 1, 20:27"],
["Khi chạy B43C mà thanh ghi 4 KHÁC thanh ghi 0 thì điều gì xảy ra?","Chạy tiếp lệnh kế tiếp như bình thường","Chương trình dừng","PC được đặt về 00","Lệnh B43C chạy lại đến khi bằng nhau","Không bằng thì PC giữ nguyên giá trị đã tăng ở bước Fetch.","Ghi âm 1, 08:34"]
]},
{ k:'b4', name:'Khoa học máy tính và AI', short:'KHMT và AI', src:'Bài 4', n:5, code:'AI', rec:'Ghi âm 3', thay:`<ul><li><b>Hai việc của agent:</b> cảm nhận môi trường và ra quyết định. <em>03:03</em></li><li><b>Mức phản xạ:</b> chỉ là các luật nếu… thì…, chưa thật sự thông minh. <em>09:33</em></li><li><b>Mức cao hơn:</b> cần tri thức, mà tri thức học từ dữ liệu quá khứ. Với máy gọi là <b>huấn luyện</b>, kết quả là <b>model</b>. <em>13:27, 22:02</em></li><li><b>Turing test theo cách thầy giảng:</b> cho máy và người làm cùng tác vụ, kết quả càng giống nhau thì máy càng thông minh. Slide thì mô tả là người hỏi không phân biệt được người hay máy. <em>29:00</em></li><li><b>Hai thứ khó cảm nhận nhất:</b> hình ảnh (computer vision) và ngôn ngữ (xử lý ngôn ngữ tự nhiên). <em>32:43, 34:43</em></li><li><b>Heuristic:</b> luật rút từ kinh nghiệm chuyên gia, tính nhanh, độ chính xác chấp nhận được. Ví dụ từ viết hoa thì là tên riêng. <em>39:03</em></li><li><b>Mạng nơ-ron:</b> học là đi tìm <b>tham số</b>. Nơ-ron có 3 đầu vào thì có 4 tham số: 3 trọng số và 1 ngưỡng. <em>56:07, 64:55</em></li><li><b>Học có giám sát:</b> chọn tham số để dự đoán lệch với kết quả thật ít nhất. Nhãn lấy từ quan sát hoặc chuyên gia. <em>61:21, 67:27</em></li><li><b>Deep learning:</b> nhiều lớp ẩn, đầu ra lớp này là đầu vào lớp kia. <em>66:06</em></li><li><b>Học không giám sát:</b> gom cụm, giống nhau thì cùng cụm, khác nhau thì khác cụm. <em>70:53</em></li></ul>`, sum:`
<h3>Khái niệm</h3>
<ul><li><b>AI</b>: lĩnh vực của KHMT nhằm xây dựng máy <b>tự chủ</b>, làm việc phức tạp không cần con người can thiệp; cần nhận thức (perceive) và suy luận (reason).</li><li><b>Agent</b>: “thiết bị” phản ứng với kích thích từ môi trường. <b>Sensor</b> để cảm nhận (micro, camera), <b>actuator</b> để hành động (bánh xe, tay kẹp, bộ phát giọng nói).</li><li>Mức hành vi: <b>phản xạ</b> (đáp ứng định sẵn) → cần tri thức về môi trường: <b>tìm đích</b>, <b>học</b>.</li></ul>
<h3>Hai hướng nghiên cứu</h3>
<ul><li><b>Engineering track</b>: làm hệ thống có hành vi thông minh, hướng <b>hiệu năng</b>.</li><li><b>Theoretical track</b>: hiểu trí thông minh của người và động vật, hướng <b>mô phỏng</b>.</li></ul>
<h3>Turing test</h3>
<p>Alan Turing đề xuất năm 1950. Người hỏi giao tiếp qua máy đánh chữ và phải đoán đối tượng là người hay máy.</p>
<h3>Suy luận và heuristic</h3>
<p>Suy luận: rút ra kết luận từ tiền đề. Heuristic: “quy tắc kinh nghiệm”; phải <b>dễ tính hơn</b> lời giải đầy đủ và <b>ước lượng hợp lý</b> khoảng cách tới đích.</p>
<h3>Các kiểu học</h3>
<dl><dt>Bắt chước</dt><dd>Người làm mẫu từng bước, máy ghi lại.</dd><dt>Có giám sát</dt><dd>Học từ các cặp đầu vào và đầu ra mẫu.</dd><dt>Không giám sát</dt><dd>Dữ liệu không nhãn, tự tìm điểm chung.</dd><dt>Tăng cường</dt><dd>Chọn hành động để tối đa phần thưởng tích lũy.</dd></dl>
<h3>Mạng nơ-ron nhân tạo</h3>
<p>Mỗi đầu vào nhân với trọng số rồi cộng lại. Tổng <b>vượt ngưỡng</b> thì xuất 1, ngược lại 0. “Lập trình” mạng bằng cách <b>điều chỉnh trọng số</b> theo phản hồi từ ví dụ.</p>`,
q:[
["Mục tiêu của lĩnh vực trí tuệ nhân tạo là gì?","Xây dựng máy tự chủ, làm việc phức tạp không cần con người can thiệp","Tăng tốc độ xung nhịp của CPU","Thay thế hệ điều hành bằng phần cứng","Lưu trữ dữ liệu lớn với chi phí thấp","Autonomous machines: có thể nhận thức và suy luận."],
["Trong AI, agent là gì?","Một “thiết bị” phản ứng với kích thích từ môi trường","Một loại bộ nhớ của robot","Người lập trình hệ thống AI","Tập dữ liệu dùng để huấn luyện","Agent có thể là robot, máy bay tự hành, nhân vật game hay một tiến trình trên mạng."],
["Nhóm nào gồm toàn actuator?","Bánh xe, tay kẹp, bộ tổng hợp giọng nói","Micro, camera, cảm biến khoảng cách","Camera, bánh xe, micro","Cảm biến đất, cánh, camera","Actuator để hành động; micro, camera, cảm biến là sensor."],
["Thành phần nào là sensor của một agent?","Camera","Chân robot","Tay kẹp","Bộ tổng hợp giọng nói","Sensor thu nhận thông tin từ môi trường."],
["Hành vi phản xạ (reflex) của agent là gì?","Hành động định sẵn ứng với dữ liệu đầu vào","Phản ứng cải thiện dần theo thời gian","Lập kế hoạch để đạt mục tiêu","Suy luận từ tri thức về môi trường","Đây là mức hành vi thông minh thấp nhất."],
["Hành vi nào cần agent có tri thức về môi trường?","Tìm cách thắng một ván cờ","Phản xạ với một tín hiệu định sẵn","Bật đèn khi công tắc được nhấn","Phát tiếng bíp khi có dữ liệu vào","Goal seeking và learning cao hơn mức phản xạ."],
["Hướng nghiên cứu engineering track trong AI có đặc điểm gì?","Hướng hiệu năng, tạo ra sản phẩm đạt mục tiêu","Hướng mô phỏng, tìm hiểu trí thông minh con người","Chỉ nghiên cứu sinh học thần kinh","Chỉ nghiên cứu đạo đức AI","Performance oriented. Simulation oriented là theoretical track."],
["Hướng theoretical track trong AI nhằm mục đích gì?","Hiểu trí thông minh của con người và động vật dưới góc độ tính toán","Tạo sản phẩm thương mại nhanh nhất","Chế tạo cánh tay cơ khí","Tối ưu chi phí phần cứng","Simulation oriented: mở rộng hiểu biết về trí thông minh."],
["Turing test được đề xuất năm nào?","1950","1945","1969","1990","Do Alan Turing đề xuất."],
["Turing test kiểm tra điều gì?","Người hỏi có phân biệt được đối tượng là người hay máy không","Máy tính giải toán nhanh đến mức nào","Robot có di chuyển được trong mê cung không","Chương trình có lỗi cú pháp không","Hai bên giao tiếp bằng máy đánh chữ để người hỏi không thấy đối tượng."],
["Hai lĩnh vực nhận thức (perception) đặc biệt khó theo bài giảng là gì?","Hiểu hình ảnh và ngôn ngữ","Đo nhiệt độ và áp suất","Cộng và nhân số lớn","Lưu trữ và truyền dữ liệu","Agent phải hiểu được đầu vào từ sensor."],
["Rút ra kết luận từ các tiền đề bằng một phương pháp cho trước gọi là gì?","Reasoning","Perception","Imitation","Sampling","Suy luận: tìm điều cần biết từ điều đã biết."],
["Heuristic là gì?","Quy tắc kinh nghiệm để ra quyết định","Thuật toán luôn cho lời giải tối ưu","Một loại cảm biến","Phép đo tốc độ CPU","Rule of thumb; không bảo đảm tối ưu."],
["Yêu cầu của một heuristic tốt là gì?","Dễ tính hơn lời giải đầy đủ và ước lượng hợp lý khoảng cách tới đích","Khó tính hơn nhưng luôn chính xác","Không liên quan tới đích cần đạt","Phải duyệt hết mọi trường hợp","Hai điều kiện trong slide Heuristic Strategies."],
["Học từ các cặp đầu vào và đầu ra mẫu là kiểu học nào?","Học có giám sát","Học không giám sát","Học tăng cường","Học bắt chước","Supervised learning: học một hàm ánh xạ đầu vào sang đầu ra."],
["Thuật toán tự tìm điểm chung trong dữ liệu chưa gán nhãn thuộc kiểu học nào?","Học không giám sát","Học có giám sát","Học tăng cường","Học bắt chước","Unsupervised learning không nhận phản hồi đúng sai."],
["Agent học cách hành động để tối đa phần thưởng tích lũy. Đây là kiểu học nào?","Học tăng cường","Học có giám sát","Học không giám sát","Học bắt chước","Reinforcement learning, cumulative reward."],
["Người dùng làm mẫu các bước và máy chỉ ghi lại. Đây là kiểu học nào?","Bắt chước (imitation)","Tăng cường","Không giám sát","Có giám sát","Cách học đơn giản nhất trong slide."],
["Một nơ-ron nhân tạo xuất ra 1 khi nào?","Tổng đầu vào có trọng số vượt ngưỡng","Mọi đầu vào đều bằng 1","Tổng trọng số bằng 0","Có ít nhất một đầu vào bằng 0","Ngược lại thì xuất 0."],
["Nơ-ron có trọng số 2, −1, 3 và ngưỡng 3. Đầu vào 1, 1, 1 thì đầu ra là gì?","1, vì tổng 4 vượt ngưỡng 3","0, vì tổng 2 không vượt ngưỡng","0, vì có trọng số âm","4, bằng tổng có trọng số","1×2 + 1×(−1) + 1×3 = 4 > 3."],
["Mạng nơ-ron nhân tạo được “lập trình” bằng cách nào?","Điều chỉnh trọng số dựa vào phản hồi từ ví dụ","Viết các câu lệnh if, else cho từng nơ-ron","Thay đổi tốc độ xung nhịp","Xóa các đầu vào gây sai","Huấn luyện chính là điều chỉnh trọng số."],
["Thời kỳ đầu, robotics gắn chặt với việc phát triển thứ gì?","Cánh tay cơ khí (manipulator)","Mạng xã hội","Hệ quản trị CSDL","Trình duyệt web","Cánh tay có khuỷu, cổ tay, bàn tay hoặc dụng cụ."],
["Ví dụ nào là agent nhưng KHÔNG phải một cỗ máy vật lý?","Nhân vật trong trò chơi điện tử","Cánh tay robot trong nhà máy","Máy bay tự hành","Xe tự lái","Agent có thể là nhân vật game hoặc một tiến trình trên Internet."],
["Agent có phản ứng ngày càng tốt hơn theo thời gian thể hiện khả năng gì?","Học (learning)","Phản xạ (reflex)","Cảm nhận âm thanh","Di chuyển","An agent's responses improve over time."],
["Nơ-ron có trọng số 1, 1 và ngưỡng 3. Đầu vào 1, 1 thì đầu ra là gì?","0, vì tổng 2 không vượt ngưỡng 3","1, vì mọi đầu vào đều bằng 1","2, bằng tổng có trọng số","1, vì trọng số đều dương","Chỉ xuất 1 khi tổng vượt ngưỡng."],
["Huấn luyện bộ lọc thư rác từ các thư đã gán nhãn “rác” và “không rác” là kiểu học nào?","Có giám sát","Không giám sát","Tăng cường","Bắt chước","Có cặp đầu vào (thư) và đầu ra mẫu (nhãn)."],
["Tự động gom khách hàng thành các nhóm giống nhau khi không có nhãn sẵn là kiểu học nào?","Không giám sát","Có giám sát","Tăng cường","Bắt chước","Tìm điểm chung trong dữ liệu chưa gán nhãn."],
["Trong Turing test theo bài giảng, người hỏi giao tiếp với đối tượng bằng gì?","Máy đánh chữ","Giọng nói trực tiếp","Video","Tay cầm điều khiển","Nhờ vậy người hỏi không nhìn hay nghe thấy đối tượng."],
["Robot thật sự tự chủ cần tiến bộ ở những mặt nào?","Nhận thức và suy luận","Dung lượng đĩa và màu sơn","Tốc độ in và độ phân giải","Tên miền và địa chỉ IP","Truly autonomous robots require progress in perception and reasoning."],
["AI giao thoa với những ngành nào theo bài giảng?","Tâm lý học, thần kinh học, toán học, ngôn ngữ học","Kế toán, luật, du lịch","Chỉ kỹ thuật điện","Chỉ toán học","Ngoài ra còn có kỹ thuật điện và cơ khí."],
["Một agent ở mức phản xạ (reflex) ra quyết định dựa vào đâu?","Các luật nếu… thì… cho sẵn","Tri thức học từ dữ liệu","Phần thưởng tích lũy","Mạng nơ-ron nhiều lớp","Thầy ví dụ: trời xanh và nhiệt độ thấp thì kết luận không mưa. Mức này chưa thật sự thông minh.","Ghi âm 3, 09:33"],
["Để thông minh hơn mức phản xạ, máy tính cần có gì?","Tri thức học được từ dữ liệu","Nhiều luật if, else hơn","Màn hình lớn hơn","Nhiều cảm biến hơn","Máy cảm nhận và ra quyết định dựa trên tri thức, và tri thức đến từ việc học dữ liệu quá khứ.","Ghi âm 3, 13:27"],
["Ở con người gọi là “học”. Với máy tính, quá trình này thường gọi là gì?","Huấn luyện (training)","Biên dịch (compile)","Khởi động (booting)","Gỡ lỗi (debugging)","Kết quả huấn luyện là một mô hình (model) chứa tri thức.","Ghi âm 3, 22:02"],
["Theo cách thầy giảng, dùng ý tưởng Turing test để đo độ thông minh của agent thế nào?","Cho máy và người làm cùng một tác vụ, kết quả càng giống nhau càng thông minh","Đo số phép tính máy làm được mỗi giây","Đếm số luật if, else trong chương trình","So dung lượng bộ nhớ của hai máy","Cần định nghĩa một độ đo để so kết quả của máy với kết quả của người.","Ghi âm 3, 29:00"],
["Lĩnh vực giúp máy tính hiểu hình ảnh và video gọi là gì?","Computer vision (thị giác máy tính)","Xử lý ngôn ngữ tự nhiên","Hệ quản trị CSDL","Điện toán đám mây","Video về bản chất là nhiều hình ảnh liên tiếp trong mỗi giây.","Ghi âm 3, 34:43"],
["Lĩnh vực giúp máy tính hiểu câu nói, văn bản của con người gọi là gì?","Xử lý ngôn ngữ tự nhiên","Thị giác máy tính","Robotics","Mạng máy tính","Hình ảnh và ngôn ngữ là hai thứ khó cảm nhận nhất.","Ghi âm 3, 34:43"],
["Ưu điểm của luật heuristic là gì?","Tính nhanh, độ chính xác ở mức chấp nhận được","Luôn đúng tuyệt đối","Không cần con người đặt ra","Tự học từ dữ liệu không nhãn","Đổi một phần độ chính xác lấy tốc độ.","Ghi âm 3, 39:03"],
["Các luật heuristic thường được rút ra từ đâu?","Kinh nghiệm của chuyên gia","Dữ liệu có gán nhãn","Phần thưởng của môi trường","Trọng số của mạng nơ-ron","Ví dụ hỏi bác sĩ dấu hiệu nhận biết bệnh rồi viết thành luật.","Ghi âm 3, 39:30"],
["Tìm tên riêng trong văn bản bằng quy tắc “từ viết hoa thì là tên riêng” là ví dụ của gì?","Luật heuristic","Học không giám sát","Học tăng cường","Turing test","Đơn giản, nhanh, đúng ở mức chấp nhận được nhưng có lúc sai.","Ghi âm 3, 39:50"],
["Quá trình học của mạng nơ-ron thực chất là đi tìm cái gì?","Các tham số: trọng số và ngưỡng","Số lượng dữ liệu đầu vào","Tên của các nhãn","Ngôn ngữ lập trình phù hợp","Dạng công thức đã có sẵn, học là tìm giá trị tham số phù hợp nhất.","Ghi âm 3, 56:07"],
["Một nơ-ron có 3 đầu vào và 1 ngưỡng thì có bao nhiêu tham số cần học?","4","3","1","6","Ba trọng số w1, w2, w3 và một ngưỡng.","Ghi âm 3, 64:55"],
["Khi huấn luyện có giám sát, người ta tìm tham số sao cho điều gì xảy ra?","Sai lệch giữa kết quả dự đoán và kết quả thật nhỏ nhất","Sai lệch giữa dự đoán và thực tế lớn nhất","Mọi trọng số đều bằng 0","Số đầu vào giảm còn một","Đây là ý nghĩa của công thức Min |A−1| + |B−0| + |C−0| trên slide.","Ghi âm 3, 61:21"],
["Khi đầu ra của lớp nơ-ron này là đầu vào của lớp kia, qua nhiều lớp ẩn, cách học đó gọi là gì?","Deep learning (học sâu)","Reflex","Học bắt chước","Heuristic search","Số tham số rất lớn nên việc tối ưu phức tạp, cần máy mạnh.","Ghi âm 3, 67:02"],
["Gom cụm dữ liệu tốt khi nào?","Các phần tử giống nhau cùng cụm, khác nhau thì khác cụm","Mỗi cụm có đúng một phần tử","Mọi phần tử nằm trong một cụm","Các phần tử khác nhau nằm cùng cụm","Gom cụm là bài toán điển hình của học không giám sát.","Ghi âm 3, 70:53"],
["Đưa một ảnh 6 × 6 điểm ảnh vào mạng nơ-ron, mỗi điểm ảnh là một đầu vào. Có bao nhiêu đầu vào?","36","12","6","66","6 × 6 = 36 đầu vào.","Ghi âm 3, 56:56"],
["Huấn luyện camera báo cháy từ các ảnh đã ghi sẵn “có cháy” hoặc “không cháy” là kiểu học nào?","Có giám sát","Không giám sát","Tăng cường","Bắt chước","Dữ liệu đã có nhãn.","Ghi âm 3, 46:55"],
["Nhãn của dữ liệu huấn luyện thường lấy từ đâu?","Quan sát trong quá khứ hoặc chuyên gia gán","Máy tự nghĩ ra ngẫu nhiên","Hệ điều hành cung cấp","Tốc độ của CPU","Ví dụ: ghi lại ngày nào mưa, hoặc bác sĩ kết luận phim nào có bệnh.","Ghi âm 3, 67:27"],
["Hướng engineering trong AI được thầy mô tả là làm gì?","Tìm hiểu nghiệp vụ thực tế rồi đưa AI vào để tăng năng suất","Chứng minh các định lý toán học","Nghiên cứu cấu tạo bộ não","Chế tạo vi xử lý mới","Ví dụ trong lớp học: điểm danh, coi thi, chấm bài bằng AI.","Ghi âm 3, 22:42"]
]},
{ k:'b5', name:'Hệ điều hành', short:'Hệ điều hành', src:'Bài 5', n:5, code:'OS', sum:`
<h3>Vai trò</h3>
<p>Lớp phần mềm giữa phần cứng và ứng dụng/người dùng. Vừa là <b>máy ảo</b> (dễ dùng, an toàn), vừa là <b>bộ quản lý tài nguyên</b> (công bằng, hiệu quả).</p>
<h3>Phân loại theo hình thức xử lý</h3>
<dl><dt>Theo lô</dt><dd>Xong chương trình này mới tới chương trình khác.</dd><dt>Đa chương</dt><dd>Chương trình chờ nhập liệu thì nhường CPU. Mục tiêu: <b>tận dụng tối đa CPU</b>. Không ép dừng được.</dd><dt>Chia sẻ thời gian</dt><dd>Chia khoảng thời gian bằng nhau, hết giờ thì <b>bị ép dừng</b>. Mục tiêu: <b>giảm thời gian phản hồi</b>.</dd><dt>Song song</dt><dd>Nhiều bộ xử lý cùng chạy các phần việc.</dd><dt>Phân tán</dt><dd>Nhiều máy nối mạng, dùng như một máy lớn.</dd><dt>Thời gian thực</dt><dd>Có thời hạn. Hard: trễ là thảm họa (điều khiển bay). Soft: trễ chỉ khó chịu (multimedia).</dd></dl>
<h3>Các thế hệ hệ điều hành</h3>
<p>1945–55 không có HĐH → 1955–65 đơn chương, theo lô → 1965–80 đa chương, chia sẻ thời gian → 1980–nay cho máy cá nhân và thiết bị cầm tay.</p>
<h3>Tập tin</h3>
<ul><li><b>Văn bản thô</b>: không header, sửa bằng trình soạn thảo đơn giản. .txt, .cpp; có cấu trúc: .rtf, .html.</li><li><b>Nhị phân</b>: thường có header, cần phần mềm chuyên dụng. .exe, .dll, .doc, .jpg, .mp3.</li></ul>
<h3>Sáu bước khởi động</h3>
<ol><li>Kích hoạt BIOS và Setup</li><li>POST: tự kiểm tra thiết bị</li><li>Nạp hệ điều hành: nạp kernel vào bộ nhớ</li><li>Cấu hình hệ thống: registry, driver, PnP</li><li>Nạp tiện ích: antivirus, âm lượng, nguồn điện</li><li>Xác thực người dùng</li></ol>
<p>Cold boot: bật máy đang tắt. Warm boot: khởi động lại máy đang chạy. Boot loader nằm trong ROM.</p>
<h3>Thành phần và tiến trình</h3>
<ul><li>User interface (shell, GUI, menu) và <b>kernel</b>: file manager, device drivers, memory manager, scheduler và dispatcher.</li><li>Bộ nhớ ảo dùng một phần đĩa cứng để mở rộng RAM. Chuyển trang là <b>paging</b>; paging quá mức là <b>thrashing</b>.</li><li><b>Scheduler</b>: thêm, xóa tiến trình trong bảng tiến trình. <b>Dispatcher</b>: cấp time slice; hết giờ báo bằng <b>interrupt</b>.</li><li>Semaphore là cờ điều khiển. Critical region: mỗi lúc chỉ một tiến trình. Yêu cầu đó gọi là mutual exclusion.</li></ul>
<h3>Ba điều kiện của deadlock</h3>
<p>Tranh chấp tài nguyên không chia sẻ được; xin tài nguyên từng phần; tài nguyên đã cấp không thể bị thu hồi.</p>`,
q:[
["Hệ điều hành nằm ở đâu trong hệ thống máy tính?","Giữa phần cứng và ứng dụng/người dùng","Giữa CPU và ALU","Bên trên các ứng dụng","Bên trong bộ nhớ ngoài, tách khỏi phần cứng","Nó cung cấp giao diện máy ảo và quản lý tài nguyên."],
["Với vai trò resource manager, hệ điều hành giúp chia sẻ tài nguyên theo tiêu chí nào?","Công bằng và hiệu quả","Dễ dàng và đẹp mắt","Ngẫu nhiên và bí mật","Ưu tiên chương trình lớn nhất","“Dễ dàng và an toàn” là tiêu chí của vai trò máy ảo."],
["Hệ thống xử lý theo lô hoạt động thế nào?","Hoàn tất từng chương trình một theo thứ tự","Luân phiên chương trình theo khoảng thời gian","Chạy mọi chương trình trên nhiều CPU","Chạy chương trình có thời hạn gần nhất","Đọc đầu vào, xử lý, xuất kết quả, rồi tới chương trình kế."],
["Mục tiêu chính của hệ thống đa chương là gì?","Tận dụng tối đa CPU","Giảm thời gian phản hồi cho người dùng","Bảo đảm không trễ hạn","Gộp nhiều máy thành một","Giảm thời gian phản hồi là mục tiêu của hệ chia sẻ thời gian."],
["Mục tiêu chính của hệ thống chia sẻ thời gian là gì?","Giảm thiểu thời gian phản hồi cho người dùng","Tận dụng tối đa CPU","Tiết kiệm bộ nhớ ngoài","Loại bỏ nhu cầu dùng interrupt","Mỗi chương trình đều được chạy sau một khoảng thời gian biết trước."],
["Điểm khác biệt của hệ chia sẻ thời gian so với hệ đa chương là gì?","Có thể ép chương trình đang chiếm CPU phải tạm dừng","Chỉ chạy được một chương trình","Không cần CPU","Chương trình phải tự rời bỏ CPU","Hệ đa chương phải chờ chương trình tự rời CPU."],
["Throughput là gì?","Số chương trình hoàn thành trên một đơn vị thời gian","Thời gian phản hồi trung bình","Dung lượng RAM còn trống","Số người dùng đăng nhập","Định nghĩa trong slide so sánh đa chương và chia sẻ thời gian."],
["Hệ thống điều khiển bay thuộc loại nào?","Hard real-time","Soft real-time","Batch","Time-sharing","Trễ hạn có thể gây thảm họa."],
["Ứng dụng multimedia được xếp vào loại hệ thống nào?","Soft real-time","Hard real-time","Batch","Phân tán","Trễ một chút chỉ gây khó chịu."],
["Hệ thống nào giúp dùng tài nguyên của nhiều máy nối mạng như một máy tính lớn?","Hệ thống phân tán","Hệ thống theo lô","Hệ thống thời gian thực","Hệ thống đơn chương","Người dùng không nhìn thấy các máy vật lý bên dưới."],
["Hệ điều hành thế hệ thứ hai (1955–1965) có đặc điểm gì?","Đơn chương, xử lý tuần tự theo lô","Chưa có hệ điều hành","Đa chương, chia sẻ thời gian","Dành cho thiết bị cầm tay","Thế hệ 1 chưa có HĐH; thế hệ 3 mới có đa chương, chia sẻ thời gian."],
["Tập tin văn bản thô có đặc điểm nào?","Không có header","Luôn có header mô tả cấu trúc","Chỉ mở được bằng phần mềm chuyên dụng","Chứa mã thực thi","Header thường có ở tập tin nhị phân."],
["Tập tin nào là văn bản thô có cấu trúc?",".html",".exe",".jpg",".doc",".rtf và .html là hai ví dụ trong slide."],
["Nhóm nào gồm toàn tập tin nhị phân?",".exe, .jpg, .mp3",".txt, .cpp, .html",".exe, .txt, .wav",".rtf, .bmp, .mp4",".txt, .cpp, .html, .rtf là văn bản."],
["BIOS được lưu ở đâu?","ROM","RAM","Đĩa cứng","Thanh ghi","Phải có sẵn ngay khi bật nguồn."],
["Bước đầu tiên khi khởi động máy tính là gì?","Kích hoạt BIOS và chương trình Setup","Tự kiểm tra POST","Nạp hệ điều hành","Xác thực người dùng","Sau đó: POST, nạp HĐH, cấu hình, tiện ích, xác thực."],
["POST dùng để làm gì?","Kiểm tra máy và thiết bị ngoại vi có hoạt động đúng không","Nạp kernel vào bộ nhớ","Xác thực tên đăng nhập và mật khẩu","Diệt virus khi khởi động","Nếu lỗi: có tiếng bíp, thông báo lỗi và máy dừng."],
["Ngay sau khi nạp hệ điều hành, bước khởi động tiếp theo là gì?","Cấu hình hệ thống","Xác thực người dùng","Nạp tiện ích hệ thống","Chạy POST","Bước 4: kiểm tra registry, driver, thiết bị plug-and-play."],
["Warm boot là gì?","Khởi động lại máy đang bật","Bật máy đang tắt","Khởi động từ USB","Khởi động ở chế độ tiết kiệm điện","Bật máy đang tắt là cold boot."],
["Boot loader làm nhiệm vụ gì?","Chuyển hệ điều hành từ bộ nhớ ngoài vào bộ nhớ chính","Dịch mã nguồn thành mã máy","Quét virus vùng khởi động","Cấp time slice cho tiến trình","Nằm trong ROM, chạy khi bật nguồn, sau đó nhảy tới HĐH."],
["Registry là gì?","Cơ sở dữ liệu lưu thông tin về phần mềm và thiết bị","Một thanh ghi của CPU","Danh sách tiến trình đang chạy","Tập tin tráo đổi trên đĩa","HĐH đọc registry ở bước cấu hình hệ thống."],
["Thành phần nào KHÔNG thuộc kernel?","Giao diện đồ họa GUI","Memory manager","Device drivers","Scheduler và dispatcher","GUI thuộc phần user interface."],
["Bộ nhớ ảo hoạt động bằng cách nào?","Dùng một phần đĩa cứng để mở rộng RAM","Dùng RAM để mở rộng đĩa cứng","Nén dữ liệu trong ROM","Dùng bộ nhớ của máy khác qua mạng","Các trang (page) được chuyển qua lại giữa RAM và đĩa."],
["Thrashing là hiện tượng gì?","Paging quá mức làm máy chậm","Hai tiến trình chờ nhau vô hạn","Đĩa cứng bị hỏng vật lý","CPU chạy quá xung nhịp","Cách cải thiện tốt nhất là thêm RAM."],
["Dispatcher làm nhiệm vụ gì?","Cấp phát time slice cho các tiến trình","Thêm tiến trình mới vào bảng tiến trình","Quản lý thư mục và tập tin","Cấp phát không gian bộ nhớ chính","Thêm và xóa tiến trình trong bảng là việc của scheduler."],
["Việc hết một time slice được báo bằng cách nào?","Interrupt","Semaphore","Tiếng bíp","Deadlock","Interrupt báo cho dispatcher đổi tiến trình."],
["Nhóm lệnh mà mỗi lúc chỉ một tiến trình được thực thi gọi là gì?","Critical region","Swap file","Process table","Time slice","Yêu cầu chỉ một tiến trình được vào gọi là mutual exclusion."],
["Semaphore là gì?","Một cờ điều khiển","Một loại bộ nhớ ngoài","Trạng thái của tiến trình","Một kiểu giao diện dòng lệnh","Control flag, dùng khi tranh chấp tài nguyên."],
["Điều kiện nào KHÔNG phải điều kiện cần để có deadlock?","Tài nguyên chia sẻ được cho mọi tiến trình cùng lúc","Tranh chấp tài nguyên không chia sẻ được","Tài nguyên được yêu cầu từng phần","Tài nguyên đã cấp không thể bị thu hồi","Nếu tài nguyên chia sẻ được thì không có tranh chấp."],
["Process (tiến trình) là gì?","Hoạt động thực thi một chương trình","Một chương trình lưu trên đĩa","Một tập tin nhị phân","Một thiết bị ngoại vi","Chương trình là tập lệnh tĩnh, tiến trình là việc đang chạy nó."]
]},
{ k:'b6', name:'Mạng máy tính và virus', short:'Mạng, virus', src:'Bài 6', n:5, code:'NET', sum:`
<h3>Phân loại mạng</h3>
<dl><dt>Theo chức năng</dt><dd>Ngang hàng (peer to peer): vai trò như nhau. Khách – chủ (client/server).</dd><dt>LAN</dt><dd>Nhà, trường, phòng làm việc. Nhanh, trên 100 Mbps.</dd><dt>MAN</dt><dd>Một thành phố. 1–10 Mbps.</dd><dt>WAN</dt><dd>Trong quốc gia hoặc giữa các quốc gia. Dưới 1 Mbps.</dd><dt>Cấu hình</dt><dd>Trục tuyến (bus), hình sao (star), hình vòng (ring).</dd></dl>
<p class="note">Các con số tốc độ lấy đúng theo slide để làm bài thi, thực tế hiện nay cao hơn nhiều.</p>
<h3>Thiết bị kết nối</h3>
<dl><dt>Repeater</dt><dd>Chỉ truyền lại tín hiệu.</dd><dt>Bridge</dt><dd>Như repeater nhưng chỉ chuyển thông điệp “có nghĩa”, giữa 2 mạng tương thích.</dd><dt>Switch</dt><dd>Nối <b>nhiều</b> mạng tương thích.</dd><dt>Router</dt><dd>Nối nhiều mạng <b>không tương thích</b>, tạo thành internet.</dd></dl>
<h3>Lịch sử Internet</h3>
<dl><dt>1969</dt><dd>ARPANET, Bộ Quốc phòng Mỹ, 4 điểm đầu tiên.</dd><dt>1971</dt><dd>Email, Ray Tomlinson, ký tự @.</dd><dt>1973</dt><dd>Nối xuyên Đại Tây Dương tới UCL (London).</dd><dt>1974</dt><dd>Tiền đề TCP/IP, xuất hiện từ “Internet”.</dd><dt>1984</dt><dd>DNS, hệ thống tên miền.</dd><dt>1986</dt><dd>NSFNET.</dd><dt>1990</dt><dd>World Wide Web, Tim Berners-Lee; HTML, HTTP, URL. ARPANET ngừng.</dd></dl>
<h3>Địa chỉ, dịch vụ, web</h3>
<ul><li>IPv4: 32 bit. IPv6: 128 bit. ISP có 3 cấp; Access ISP (tier 3) nối người dùng vào Internet.</li><li>HTML: ngôn ngữ viết trang. HTTP: giao thức trao đổi giữa browser và web server. URL: địa chỉ duy nhất của tài liệu.</li><li>Client-side: JavaScript, Java applet, Flash. Server-side: CGI, Servlet, JSP/ASP, PHP.</li></ul>
<h3>Virus và phần mềm độc hại</h3>
<dl><dt>Virus</dt><dd>Tự sao chép. Ba loại: khởi động, tập tin (.com, .exe, .bat), macro (Word, Excel, PowerPoint).</dd><dt>Trojan</dt><dd><b>Không tự lây lan</b>, ăn cắp thông tin.</dd><dt>Backdoor</dt><dd>Trojan mở cổng cho hacker điều khiển từ xa.</dd><dt>Adware</dt><dd>Đổi trang chủ, bật quảng cáo.</dd><dt>Spyware</dt><dd>Theo dõi, thu thập thông tin.</dd><dt>Worm</dt><dd>Lây lan rộng và nhanh nhất.</dd><dt>Rootkit</dt><dd><b>Che giấu</b> tiến trình, tập tin.</dd></dl>`,
q:[
["Hai mục đích chính của mạng máy tính là gì?","Trao đổi thông tin và chia sẻ tài nguyên","Tăng xung nhịp CPU và dung lượng RAM","Diệt virus và sao lưu dữ liệu","Thay thế hệ điều hành và phần mềm","Hai mục đích nêu trong slide."],
["Trong mạng ngang hàng (peer to peer), các máy tính có vai trò thế nào?","Như nhau","Một máy chủ, còn lại là khách","Luân phiên làm máy chủ theo giờ","Phụ thuộc vào router","Mô hình có phân chia cung cấp và yêu cầu là client/server."],
["Mạng nối các máy trong phạm vi nhỏ như nhà ở, trường học là mạng gì?","LAN","MAN","WAN","ARPANET","Local Area Network, tốc độ cao nhất trong ba loại."],
["Mạng MAN có phạm vi nào?","Một thành phố","Một phòng làm việc","Giữa các quốc gia","Toàn cầu","Metropolitan Area Network, hình thành từ việc nối các mạng cục bộ."],
["Theo slide, sắp xếp nào đúng về tốc độ từ cao xuống thấp?","LAN, MAN, WAN","WAN, MAN, LAN","MAN, LAN, WAN","LAN, WAN, MAN","LAN trên 100 Mbps, MAN 1–10 Mbps, WAN dưới 1 Mbps."],
["Thiết bị nào nối nhiều mạng KHÔNG tương thích?","Router","Repeater","Bridge","Switch","Bridge và switch chỉ nối các mạng tương thích."],
["Thiết bị nào chỉ đơn thuần truyền tín hiệu giữa hai mạng, không chọn lọc?","Repeater","Bridge","Router","Server","Bridge tương tự nhưng chỉ chuyển thông điệp “có nghĩa”."],
["Bridge khác repeater ở điểm nào?","Chỉ chuyển tiếp thông điệp có nghĩa giữa hai mạng","Nối được các mạng không tương thích","Nối được nhiều hơn hai mạng","Chỉ dùng cho mạng không dây","Nối nhiều mạng tương thích là switch."],
["Switch dùng để làm gì?","Liên kết nhiều mạng tương thích","Liên kết nhiều mạng không tương thích","Đổi tên miền thành địa chỉ IP","Khuếch đại tín hiệu giữa đúng hai mạng","Switch giống bridge nhưng nối được nhiều mạng."],
["Ba cấu hình mạng trong bài giảng là gì?","Trục tuyến, hình sao, hình vòng","LAN, MAN, WAN","Client, server, peer","Cáp, sóng vô tuyến, quang","Bus, star, ring."],
["Tiền thân của Internet là mạng nào?","ARPANET","NSFNET","World Wide Web","UCL","Dự án của Bộ Quốc phòng Mỹ, 1969."],
["Ai phát triển email và đề nghị dùng ký tự @?","Ray Tomlinson","Tim Berners-Lee","Alan Turing","John Von Neumann","Năm 1971; @ ngăn cách tên người dùng và tên máy."],
["Theo slide, đề xuất là tiền đề của giao thức TCP/IP ra đời năm nào?","1974","1969","1984","1990","Thuật ngữ “Internet” cũng xuất hiện lần đầu năm này."],
["Hệ thống tên miền DNS ra đời năm nào?","1984","1971","1986","1997","1986 là NSFNET, 1971 là email."],
["DNS giúp người dùng làm gì?","Truy cập máy tính bằng tên miền dễ nhớ thay cho địa chỉ IP","Mã hóa nội dung trang web","Gửi thư điện tử nhanh hơn","Tăng băng thông mạng","Domain Name System ánh xạ tên miền với địa chỉ IP."],
["Ai hiện thực World Wide Web năm 1990?","Tim Berners-Lee","Ray Tomlinson","Alan Turing","Charles Babbage","HTML, HTTP và URL ra đời cùng lúc."],
["Địa chỉ IPv4 và IPv6 dài lần lượt bao nhiêu bit?","32 và 128","32 và 64","64 và 128","16 và 32","IPv4 32 bit, IPv6 128 bit."],
["HTTP là gì?","Giao thức trao đổi giữa trình duyệt và web server","Ngôn ngữ đánh dấu siêu văn bản","Địa chỉ duy nhất của tài liệu trên web","Chương trình hiển thị trang web","HTML là ngôn ngữ, URL là địa chỉ, browser là chương trình hiển thị."],
["URL là gì?","Địa chỉ duy nhất của một tài liệu trên web","Giao thức truyền tập tin","Ngôn ngữ viết trang web","Nhà cung cấp dịch vụ Internet","Uniform Resource Locator."],
["Công nghệ nào chạy ở phía máy khách (client-side)?","JavaScript","PHP","Servlet","CGI","PHP, Servlet, CGI, JSP/ASP chạy ở máy chủ."],
["Giao thức nào dùng để truyền tập tin?","FTP","HTTP","NNTP","VoIP","File Transfer Protocol. NNTP dành cho tin tức, VoIP cho thoại."],
["Nhà cung cấp dịch vụ cấp nào trực tiếp cung cấp kết nối vào Internet cho người dùng?","Access ISP (tier 3)","Tier-1 ISP","Tier-2 ISP","Domain Name Server","Kết nối qua hot spot, điện thoại, cáp, DSL, cáp quang."],
["Đặc điểm định nghĩa của virus máy tính là gì?","Có khả năng tự sao chép sang đối tượng khác để phá hoại","Luôn ẩn mình trong phần cứng","Chỉ lây qua mạng Internet","Chỉ hiển thị quảng cáo","Lây qua USB, email, Internet."],
["Virus macro lây vào loại tập tin nào?","Tập tin Word, Excel, PowerPoint","Tập tin .exe và .com","Vùng khởi động của ổ cứng","Tập tin .mp3 và .jpg",".exe, .com là virus tập tin; vùng khởi động là virus khởi động."],
["Loại mã độc nào KHÔNG có khả năng tự lây lan?","Trojan","Worm","Virus tập tin","Virus macro","Trojan xâm nhập rồi ăn cắp thông tin gửi cho chủ nhân."],
["Loại Trojan tự mở một cổng dịch vụ để hacker kết nối từ xa là gì?","Backdoor","Adware","Rootkit","Worm","Backdoor nhận và thực hiện lệnh của kẻ tấn công."],
["Bộ công cụ che giấu tiến trình, tập tin trong hệ thống là gì?","Rootkit","Spyware","Adware","Worm","Task Manager hay Registry Editor thông thường không phát hiện được."],
["Trang chủ trình duyệt bị đổi và liên tục bật cửa sổ quảng cáo là dấu hiệu của loại nào?","Adware","Rootkit","Virus khởi động","Backdoor","Phần mềm quảng cáo bất hợp pháp."],
["Loại mã độc nào có sức lây lan rộng và nhanh nhất theo bài giảng?","Worm","Trojan","Adware","Spyware","Kết hợp sức phá hoại của virus và sự âm thầm của Trojan."],
["Spyware làm gì?","Theo dõi và thu thập thông tin người dùng","Mã hóa ổ cứng","Phá vùng khởi động","Đổi tên miền của website","Phần mềm gián điệp."]
]},
{ k:'b7', name:'Cơ sở dữ liệu và hệ thống thông tin', short:'CSDL, HTTT', src:'Ghi chú buổi 3', n:3, code:'DB', rec:'Ghi âm 2', thay:`<ul><li><b>CSDL lưu hai thứ:</b> dữ liệu và mối liên kết bên trong dữ liệu. <em>00:27</em></li><li><b>Ba giai đoạn:</b> phân tích (lưu cái gì, dùng mô hình thực thể – liên kết), thiết kế (lưu thế nào, dùng bảng), cài đặt (chọn phần mềm). Slide có thêm bước khai thác. <em>08:25, 09:13</em></li><li><b>Máy chủ CSDL</b> buộc phải nối mạng nên phải bảo mật chắc chắn. <em>06:10</em></li><li><b>CNTT chỉ là một thành phần của HTTT.</b> <em>18:18</em></li><li>HTTT chạy hoàn toàn bằng con người vẫn là HTTT. <em>16:22</em></li><li><b>Paper-based IS</b> là hệ thống lạc hậu, ít công nghệ. Cải tiến lên CBIS gọi là phát triển HTTT. <em>19:06, 23:16</em></li><li><b>Lưu trữ là thành phần quan trọng nhất,</b> nên HTTT gắn với database. <em>33:51</em></li><li><b>Hiểu nghiệp vụ đang chạy</b> là việc đầu tiên, và khó. Cần ba thứ: kiến thức nghiệp vụ, kiến thức CNTT, kỹ năng mềm. <em>24:55, 27:31</em></li><li><b>Data engineer</b> xây CSDL cho tốt và nhanh; <b>khoa học dữ liệu</b> khai thác dữ liệu đã có. <em>35:21</em></li></ul>`, sum:`
<h3>Cơ sở dữ liệu</h3>
<ul><li>Tập hợp dữ liệu có <b>liên kết nội bộ</b>, khai thác từ nhiều góc nhìn, nhiều bộ phận dùng chung.</li><li><b>Flat file</b>: mỗi bộ phận một tệp, một góc nhìn. <b>Database</b>: tích hợp, nhiều góc nhìn.</li><li>Các tầng: Người dùng → Phần mềm ứng dụng → DBMS → CSDL thực tế.</li><li>DBMS là <b>phần mềm</b>; máy chủ CSDL là <b>máy</b> cài DBMS.</li><li>Phân tích (lưu cái gì) → Thiết kế (lưu thế nào) → Cài đặt (dùng phần mềm nào) → Khai thác.</li><li>ERM: thực thể – liên kết. Relational model: bảng = quan hệ, cột = thuộc tính, dòng = bộ.</li></ul>
<h3>Hệ thống thông tin</h3>
<ul><li><b>6 thành phần</b>: con người, phần cứng, phần mềm, mạng, dữ liệu, chính sách và quy trình.</li><li><b>5 hoạt động</b>: nhập, xử lý, lưu trữ, xuất, phản hồi.</li><li>CNTT là một phần của HTTT: thiếu con người, chính sách và quy trình.</li><li>Paper-based IS và CBIS (dựa trên máy tính).</li><li>Ba vai trò, từ thấp lên cao: hỗ trợ vận hành, hỗ trợ ra quyết định, hỗ trợ chiến lược.</li><li>Dữ liệu là sự kiện thô; thông tin là dữ liệu đã có ý nghĩa.</li></ul>
<h3>Phát triển HTTT</h3>
<p>Khảo sát → Phân tích → Thiết kế → Cài đặt → Bảo trì (Investigate, Analyze, Design, Implement, Maintain).</p>
<p>Phân tích nghiệp vụ cần kiến thức nghiệp vụ, kiến thức CNTT và kỹ năng mềm.</p>
<h3>Chi phí triển khai HTTT mới</h3>
<div class="bars"><div><span>Tái cấu trúc quy trình</span><i style="width:43%"></i><b>43%</b></div><div><span>Phần mềm</span><i style="width:15%"></i><b>15%</b></div><div><span>Đào tạo, quản lý thay đổi</span><i style="width:15%"></i><b>15%</b></div><div><span>Chuyển đổi dữ liệu</span><i style="width:15%"></i><b>15%</b></div><div><span>Phần cứng</span><i style="width:12%"></i><b>12%</b></div></div>
<p class="note">Câu trên slide 15, “Which is NOT an example of information?” (A. 32, CMT8, P6, Tan Binh; B. Address; C. Address of my friend; D. B, C), chưa có đáp án chính thức trong tài liệu. Nên hỏi thầy; câu này không nằm trong đề thi thử.</p>`,
q:[
["Cơ sở dữ liệu là gì?","Tập hợp dữ liệu có liên kết nội bộ, truy cập được từ nhiều góc nhìn","Phần mềm quản lý dữ liệu","Máy tính lưu dữ liệu của công ty","Các tệp riêng rẽ của từng bộ phận","Phần mềm quản lý là DBMS, các tệp riêng rẽ là flat file."],
["Đặc điểm của flat file system là gì?","Mỗi bộ phận giữ tệp riêng, chỉ một góc nhìn","Nhiều bộ phận dùng chung dữ liệu tích hợp","Dữ liệu có liên kết nội bộ","Bắt buộc dùng mô hình quan hệ","Database system khắc phục bằng dữ liệu tích hợp, nhiều góc nhìn."],
["DBMS là gì?","Phần mềm quản lý cơ sở dữ liệu","Máy chủ lưu dữ liệu","Một mô hình dữ liệu","Người quản trị dữ liệu","Máy cài DBMS và phục vụ máy khác mới gọi là máy chủ CSDL."],
["Thứ tự các tầng khi triển khai CSDL, từ người dùng trở xuống, là gì?","Người dùng, phần mềm ứng dụng, DBMS, CSDL","Người dùng, DBMS, phần mềm ứng dụng, CSDL","Người dùng, CSDL, DBMS, phần mềm ứng dụng","Người dùng, phần mềm ứng dụng, CSDL, DBMS","Ứng dụng làm việc với CSDL thông qua DBMS."],
["Giai đoạn nào của việc xây dựng CSDL trả lời câu hỏi “cần lưu cái gì”?","Phân tích","Thiết kế","Cài đặt","Khai thác","Thiết kế: lưu như thế nào. Cài đặt: dùng phần mềm nào."],
["Chọn một hệ quản trị CSDL cụ thể để tạo CSDL thuộc giai đoạn nào?","Cài đặt","Phân tích","Thiết kế","Khảo sát","Phân tích, thiết kế rồi mới tới cài đặt."],
["ERM là viết tắt của cụm từ nào?","Entity Relationship Model","Enterprise Resource Management","Entity Record Manager","Electronic Relation Model","Mô hình thực thể – liên kết."],
["Trong mô hình quan hệ, một cột của bảng gọi là gì?","Thuộc tính (attribute)","Bộ (tuple)","Quan hệ (relation)","Thực thể (entity)","Bảng = quan hệ, dòng = bộ, cột = thuộc tính."],
["Trong mô hình quan hệ, một dòng của bảng gọi là gì?","Bộ (tuple)","Thuộc tính (attribute)","Quan hệ (relation)","Mô hình (model)","Bảng = quan hệ, dòng = bộ, cột = thuộc tính."],
["Hệ thống thông tin gồm mấy thành phần?","6","4","5","3","Con người, phần cứng, phần mềm, mạng, dữ liệu, chính sách và quy trình."],
["Thành phần nào thuộc HTTT nhưng KHÔNG thuộc phạm vi CNTT?","Con người","Phần cứng","Phần mềm","Mạng máy tính","Chính sách và quy trình cũng nằm ngoài CNTT."],
["Quan hệ giữa CNTT và HTTT là gì?","CNTT là một phần của HTTT","HTTT là một phần của CNTT","Hai khái niệm giống hệt nhau","Hai lĩnh vực không liên quan","HTTT còn có con người, chính sách và quy trình."],
["Hoạt động nào của HTTT dùng để điều chỉnh đầu vào hoặc cách xử lý?","Feedback","Output","Storage","Input","Năm hoạt động: input, processing, storage, output, feedback."],
["CBIS là gì?","Hệ thống thông tin dựa trên máy tính","Hệ thống thông tin dựa trên giấy","Một hệ quản trị CSDL","Chu trình phát triển hệ thống","Computer-Based Information System, đối lập với paper-based IS."],
["Dữ liệu khác thông tin ở điểm nào?","Dữ liệu là sự kiện thô, thông tin đã được định hình có ý nghĩa","Dữ liệu có ý nghĩa, thông tin là sự kiện thô","Dữ liệu là số, thông tin là chữ","Dữ liệu ở trên giấy, thông tin ở trên máy","HTTT biến dữ liệu thô thành thông tin."],
["Trường hợp nào là thông tin (không chỉ là dữ liệu thô)?","Báo cáo tổng doanh thu tháng theo khu vực","Từng dòng quét mã vạch tại quầy","Chuỗi số đo chưa xử lý từ cảm biến","Danh sách ký tự vừa gõ từ bàn phím","Báo cáo là dữ liệu đã tổng hợp, có ý nghĩa với người dùng."],
["Tầng vai trò cao nhất của HTTT trong doanh nghiệp là gì?","Hỗ trợ chiến lược để có lợi thế cạnh tranh","Hỗ trợ quy trình và hoạt động hằng ngày","Hỗ trợ ra quyết định","Sao lưu dữ liệu","Vận hành, ra quyết định, chiến lược."],
["Business process là gì?","Tập hợp hoạt động để tạo ra sản phẩm hoặc dịch vụ có giá trị","Phần mềm kế toán của công ty","Hoạt động phân tích của chuyên viên BA","Một loại cơ sở dữ liệu","Hoạt động tìm hiểu quy trình gọi là business process analysis."],
["Thứ tự đúng của chu trình phát triển HTTT là gì?","Khảo sát, phân tích, thiết kế, cài đặt, bảo trì","Phân tích, khảo sát, cài đặt, thiết kế, bảo trì","Thiết kế, phân tích, khảo sát, cài đặt, bảo trì","Khảo sát, thiết kế, phân tích, bảo trì, cài đặt","Investigate, Analyze, Design, Implement, Maintain."],
["Khoản chi lớn nhất khi triển khai một HTTT mới là gì?","Tái cấu trúc quy trình","Phần cứng","Phần mềm","Chuyển đổi dữ liệu","43%. Phần mềm, đào tạo, chuyển đổi dữ liệu mỗi khoản 15%, phần cứng 12%."],
["Theo slide, phần cứng chiếm bao nhiêu phần trăm chi phí triển khai HTTT mới?","12%","15%","43%","30%","Đây là khoản nhỏ nhất."],
["Phân tích nghiệp vụ đòi hỏi những nhóm năng lực nào?","Kiến thức nghiệp vụ, kiến thức CNTT, kỹ năng mềm","Chỉ kiến thức lập trình","Kiến thức phần cứng và thiết kế mạch","Kỹ năng đồ họa và dựng phim","Cần hiểu lĩnh vực như y tế, giáo dục và biết lắng nghe, trình bày, thuyết phục."],
["Theo lời thầy, thành phần quan trọng nhất của một hệ thống thông tin là gì?","Lưu trữ dữ liệu","Nhập dữ liệu","Xuất kết quả","Phần cứng","Đây là lý do ngành HTTT gắn liền với cơ sở dữ liệu.","Ghi âm 2, 33:51"],
["Kết quả của giai đoạn phân tích CSDL thường biểu diễn bằng mô hình nào?","Mô hình thực thể – liên kết (ERM)","Mô hình quan hệ","Mô hình Waterfall","Mô hình client/server","Phân tích: xem nghiệp vụ cần lưu gì. Mô hình quan hệ dùng ở giai đoạn thiết kế.","Ghi âm 2, 09:13"],
["Ở giai đoạn thiết kế CSDL, mô hình kinh điển, phổ biến nhất lưu dữ liệu dưới dạng gì?","Bảng (mô hình quan hệ)","Tệp văn bản rời","Sơ đồ thực thể","Ảnh bitmap","Thiết kế trả lời câu hỏi: lưu như thế nào.","Ghi âm 2, 09:59"],
["Một cơ sở dữ liệu lưu hai thứ gì?","Dữ liệu và mối liên kết bên trong dữ liệu","Dữ liệu và chương trình","Bảng và hình ảnh","Người dùng và mật khẩu","Nhờ lưu cả mối liên kết nên truy cập được từ nhiều góc nhìn.","Ghi âm 2, 00:27"],
["Lưu danh sách giáo viên và sinh viên ở hai file riêng thì thiếu điều gì?","Mối liên kết: giáo viên nào dạy sinh viên nào","Tên của giáo viên","Mã số sinh viên","Khả năng mở file","Chỉ lưu một chiều, nên chỉ có một góc nhìn.","Ghi âm 2, 01:40"],
["Hệ thống thông tin có hàm lượng công nghệ thấp, lạc hậu được gọi là gì?","Paper-based IS","Computer-based IS","DBMS","ERM","Hệ thống có hàm lượng công nghệ cao là CBIS.","Ghi âm 2, 19:06"],
["Quá trình cải tiến từ paper-based IS lên CBIS gọi là gì?","Phát triển hệ thống thông tin","Quản trị cơ sở dữ liệu","Chuyển đổi cơ số","Khai phá dữ liệu","Công nghệ thay đổi liên tục nên HTTT phải được cải tiến thường xuyên.","Ghi âm 2, 23:16"],
["Con người tự tiếp nhận, xử lý, lưu trữ và xuất thông tin bằng tay. Đó có phải là hệ thống thông tin không?","Có, HTTT không bắt buộc phải có máy tính","Không, vì thiếu phần mềm","Không, vì thiếu cơ sở dữ liệu","Chỉ khi có kết nối Internet","HTTT là tập hợp thành phần phối hợp với nhau; thành phần có thể là con người.","Ghi âm 2, 16:22"],
["Việc quan trọng cần làm đầu tiên trước khi phát triển một HTTT là gì?","Tìm hiểu quy trình nghiệp vụ đang chạy","Mua máy chủ mới","Viết chương trình","Đào tạo người dùng","Hiểu sai nghiệp vụ thì dự án dễ thất bại dù lập trình tốt.","Ghi âm 2, 24:55"],
["Công việc chính của kỹ sư dữ liệu (data engineer) là gì?","Xây dựng CSDL tốt để ứng dụng truy cập nhanh","Phỏng vấn người dùng về nghiệp vụ","Khai thác dữ liệu để tìm tri thức","Thiết kế giao diện","Khoa học dữ liệu mới là khai thác dữ liệu đã có để tìm ra tri thức.","Ghi âm 2, 35:21"],
["Ai là người tiếp xúc, phỏng vấn nhân viên để hiểu quy trình nghiệp vụ?","Business analyst","Database admin","Tester","Data engineer","Vì vậy người làm việc này cần kỹ năng lắng nghe, trình bày, thuyết phục.","Ghi âm 2, 28:44"],
["Vì sao máy chủ cơ sở dữ liệu cần được bảo mật chặt chẽ?","Nó phải kết nối mạng để các ứng dụng truy cập","Nó không có hệ điều hành","Nó chỉ lưu dữ liệu tạm thời","Nó dùng bộ nhớ ROM","Ngắt mạng thì an toàn nhưng ứng dụng không dùng được, nên phải nối mạng và bảo mật kỹ.","Ghi âm 2, 06:10"]
]},
{ k:'b8', name:'Kỹ thuật phần mềm', short:'Kỹ thuật PM', src:'Bài 7', n:4, code:'SE', sum:`
<h3>Kỹ thuật phần mềm là gì</h3>
<ul><li>Ngành liên quan đến <b>mọi khía cạnh</b> của việc phát triển phần mềm chuyên nghiệp.</li><li>Bốn mục tiêu: <b>chất lượng cao, chi phí thấp, đúng hạn, khách hàng hài lòng</b>.</li><li>Phần mềm khác phần cứng: không chạm vào được, linh hoạt dễ sửa, phụ thuộc con người, rất đa dạng.</li></ul>
<h3>Tỷ lệ dự án thành công (Standish Group, 2003)</h3>
<div class="bars"><div><span>Trễ hạn, vượt chi phí</span><i style="width:51%"></i><b>51%</b></div><div><span>Đúng hạn và chi phí</span><i style="width:34%"></i><b>34%</b></div><div><span>Thất bại</span><i style="width:15%"></i><b>15%</b></div></div>
<h3>Vòng đời phần mềm</h3>
<p>Phát triển → Sử dụng ⇄ Bảo trì và nâng cấp. Sau khi phát triển xong, phần mềm lặp giữa sử dụng và bảo trì.</p>
<h3>Bốn giai đoạn phát triển</h3>
<dl><dt>Phân tích</dt><dd><b>Requirements</b> hướng ứng dụng, <b>specifications</b> hướng kỹ thuật. Kết quả: tài liệu yêu cầu phần mềm.</dd><dt>Thiết kế</dt><dd>Phương pháp, công cụ, giao diện người dùng (tâm lý học, công thái học).</dd><dt>Cài đặt</dt><dd>Viết chương trình, tạo tập tin dữ liệu, xây dựng CSDL.</dd><dt>Kiểm thử</dt><dd><b>Validation</b>: đúng đặc tả. <b>Defect</b>: tìm lỗi. Ba mức: unit → integration → system.</dd></dl>
<h3>Chiến lược kiểm thử</h3>
<dl><dt>Hộp trắng</dt><dd>Glass-box, biết cấu trúc bên trong: nguyên lý Pareto, basis path testing.</dd><dt>Hộp đen</dt><dd>Chỉ nhìn đầu vào, đầu ra: giá trị biên, redundancy testing, beta testing.</dd></dl>
<h3>Mô hình phát triển</h3>
<dl><dt>Waterfall</dt><dd>Tuần tự, xong giai đoạn này mới tới giai đoạn sau.</dd><dt>Incremental</dt><dd>Chia thành nhiều phần, mỗi phần ra một bản phát hành (release).</dd><dt>Agile</dt><dd>Lặp qua các <b>sprint</b> ngắn.</dd><dt>Scrum</dt><dd>Sprint 1–4 tuần, họp Daily Scrum mỗi 24 giờ. Product Owner, Scrum Master, Team. Product Backlog → Sprint Backlog → sản phẩm → Sprint Review, Retrospective.</dd><dt>Pair programming</dt><dd>Hai người cùng lập trình.</dd></dl>
<h3>Tài liệu và quản lý dự án</h3>
<dl><dt>User</dt><dd>Sách hướng dẫn, trợ giúp trực tuyến cho khách hàng.</dd><dt>System</dt><dd>Mã nguồn, tài liệu yêu cầu, phân tích, thiết kế, kiểm thử, bảo trì.</dd><dt>Technical</dt><dd>Cài đặt, tùy biến, cập nhật.</dd><dt>Support</dt><dd>Quản lý, làm việc nhóm.</dd></dl>
<p>Quản lý dự án gồm lập kế hoạch, theo dõi và kiểm soát, quản lý phạm vi, thời gian, chi phí, rủi ro, chất lượng, nhân sự…</p>
<h3>Thiết kế theo mô-đun</h3>
<ul><li>Hàm (mệnh lệnh, structure chart), lớp (hướng đối tượng, collaboration diagram), component, dịch vụ (SOA).</li><li><b>Coupling</b>: mức phụ thuộc <b>giữa</b> các mô-đun, càng thấp càng tốt. Có control và data coupling.</li><li><b>Cohesion</b>: mức gắn kết <b>bên trong</b> mô-đun, càng cao càng tốt. Có logical và functional cohesion.</li><li><b>Design pattern</b>: khuôn mẫu cho vấn đề lặp lại. Adapter: chỉnh giao diện mô-đun cho hợp nhu cầu. Decorator: kiểm soát độ phức tạp khi có nhiều tổ hợp. Lấy cảm hứng từ kiến trúc sư Christopher Alexander.</li></ul>
<h3>Bản quyền</h3>
<dl><dt>Copyright ©</dt><dd>Tác giả giữ quyền kiểm soát, hạn chế chia sẻ và chỉnh sửa.</dd><dt>Copyleft</dt><dd>Được tự do chia sẻ, sửa đổi, nhưng phải <b>giữ nguyên quyền tự do</b> đó.</dd><dt>License</dt><dd>Cho phép sử dụng, <b>không</b> chuyển quyền sở hữu.</dd><dt>Patent</dt><dd>Phải mới, dùng được, không hiển nhiên. Tốn tiền và thời gian.</dd></dl>
<h3>Hình thức phân phối</h3>
<dl><dt>Mã nguồn mở</dt><dd>Có giấy phép như GPL: được nghiên cứu, sửa, phân phối.</dd><dt>Freeware</dt><dd>Dùng miễn phí, có thể giới hạn sao chép, phân phối.</dd><dt>Shareware</dt><dd>Dùng thử có thời hạn hoặc giới hạn tính năng.</dd><dt>Thương mại</dt><dd>Mua bản quyền, kèm hỗ trợ.</dd></dl>`,
q:[
["Nhóm nào là mục tiêu của kỹ thuật phần mềm?","Chất lượng cao, chi phí thấp, đúng hạn, khách hàng hài lòng","Nhiều dòng lệnh, nhiều tính năng, giá cao","Chạy trên mọi phần cứng và không cần bảo trì","Không cần tài liệu, không cần kiểm thử","Bốn mục tiêu trong slide mở đầu."],
["Theo báo cáo Standish Group 2003, bao nhiêu phần trăm dự án phần mềm đúng hạn và đúng chi phí?","34%","51%","15%","66%","51% trễ hạn hoặc vượt chi phí, 15% thất bại."],
["Theo báo cáo Standish Group 2003, nhóm dự án chiếm tỷ lệ cao nhất là nhóm nào?","Trễ hạn và vượt chi phí","Đúng hạn và chi phí","Thất bại hoàn toàn","Hoàn thành sớm","Nhóm này chiếm 51%."],
["Điểm khác biệt của phần mềm so với phần cứng là gì?","Không chạm vào được, linh hoạt và dễ sửa","Hao mòn cơ học theo thời gian","Không phụ thuộc vào con người","Luôn giống nhau trên mọi môi trường","Slide: cannot touch, flexible, depend on human, diverse."],
["CASE tools là gì?","Công cụ máy tính hỗ trợ kỹ thuật phần mềm","Vỏ máy tính chuyên dụng","Các trường hợp kiểm thử","Ngôn ngữ lập trình cho AI","Computer Aided Software Engineering: lập kế hoạch, tài liệu, tạo mẫu, lập trình…"],
["Git thuộc nhóm công cụ CASE nào?","Quản lý cấu hình (configuration management)","Cộng tác (collaboration)","Thiết kế giao diện","Lập kế hoạch dự án","Slack và Trello là công cụ cộng tác."],
["Trong vòng đời phần mềm, sau khi phát triển xong phần mềm lặp giữa hai pha nào?","Sử dụng và bảo trì","Phân tích và thiết kế","Cài đặt và kiểm thử","Phát triển và sử dụng","Development, rồi Use và Maintenance lặp đi lặp lại."],
["Thứ tự các giai đoạn trong pha phát triển phần mềm là gì?","Phân tích yêu cầu, thiết kế, cài đặt, kiểm thử","Thiết kế, phân tích yêu cầu, cài đặt, kiểm thử","Phân tích yêu cầu, cài đặt, thiết kế, kiểm thử","Cài đặt, kiểm thử, thiết kế, phân tích yêu cầu","Requirements analysis, Design, Implementation, Testing."],
["Requirements và specifications khác nhau thế nào?","Requirements hướng ứng dụng, specifications hướng kỹ thuật","Requirements hướng kỹ thuật, specifications hướng ứng dụng","Requirements viết sau khi kiểm thử","Hai khái niệm hoàn toàn giống nhau","Cả hai thuộc giai đoạn phân tích."],
["Tài liệu yêu cầu phần mềm là kết quả của giai đoạn nào?","Phân tích","Thiết kế","Cài đặt","Kiểm thử","Software requirements document."],
["Viết chương trình, tạo tập tin dữ liệu và xây dựng CSDL thuộc giai đoạn nào?","Cài đặt (implementation)","Phân tích","Thiết kế","Bảo trì","Create system from design."],
["Tâm lý học và công thái học được nhắc tới ở giai đoạn thiết kế vì liên quan đến gì?","Giao diện người dùng","Tốc độ biên dịch","Cấp bằng sáng chế","Quản lý bộ nhớ","Human interface (psychology and ergonomics)."],
["Validation testing nhằm mục đích gì?","Xác nhận hệ thống đáp ứng đúng đặc tả","Tìm lỗi trong mã nguồn","Đo tốc độ của phần cứng","Thuyết phục khách hàng mua","Tìm lỗi là defect testing."],
["Thứ tự các mức kiểm thử từ nhỏ đến lớn là gì?","Unit, integration, system","System, integration, unit","Integration, unit, system","Unit, system, integration","Từng đơn vị, ghép các đơn vị, rồi toàn hệ thống."],
["Kỹ thuật nào thuộc kiểm thử hộp trắng (glass-box)?","Basis path testing","Boundary value analysis","Beta testing","Redundancy testing","Hộp trắng dựa vào cấu trúc bên trong; slide xếp cả nguyên lý Pareto vào nhóm này."],
["Kỹ thuật nào thuộc kiểm thử hộp đen (black-box)?","Boundary value analysis","Basis path testing","Nguyên lý Pareto","Đọc từng nhánh của mã nguồn","Hộp đen không cần biết cấu trúc bên trong."],
["Cho một nhóm người dùng thật dùng thử trước khi phát hành chính thức gọi là gì?","Beta testing","Unit testing","Basis path testing","Integration testing","Thuộc nhóm kiểm thử hộp đen."],
["Đặc điểm của mô hình Waterfall là gì?","Các giai đoạn thực hiện tuần tự, xong bước này mới tới bước sau","Lặp qua nhiều sprint ngắn","Mỗi phần có một bản phát hành riêng","Hai người cùng viết một đoạn mã","Lần lượt: phân tích, thiết kế, cài đặt, kiểm thử."],
["Mô hình nào chia hệ thống thành nhiều phần và phát hành dần từng phần?","Incremental","Waterfall","Glass-box","Copyleft","Mỗi phần đi qua phân tích, thiết kế, cài đặt, kiểm thử rồi ra một release."],
["Trong Scrum, một sprint thường kéo dài bao lâu?","1 đến 4 tuần","24 giờ","6 tháng","1 năm","24 giờ là chu kỳ của cuộc họp Daily Scrum."],
["Cuộc họp nào trong Scrum diễn ra mỗi 24 giờ?","Daily Scrum","Sprint Review","Sprint Retrospective","Sprint Planning","Review và Retrospective diễn ra cuối sprint, Planning ở đầu sprint."],
["Danh sách yêu cầu được xếp thứ tự ưu tiên cho toàn sản phẩm trong Scrum gọi là gì?","Product Backlog","Sprint Backlog","Burndown chart","Daily Scrum","Sprint Backlog chỉ gồm việc được chọn cho một sprint."],
["Mã nguồn và tài liệu thiết kế, kiểm thử thuộc loại tài liệu nào?","System documentation","User documentation","Technical documentation","Support documentation","User: cho khách hàng. Technical: cài đặt, tùy biến, cập nhật."],
["Tài liệu hướng dẫn cài đặt, tùy biến và cập nhật phần mềm là loại nào?","Technical documentation","User documentation","System documentation","Support documentation","Support documentation phục vụ quản lý và làm việc nhóm."],
["Một thiết kế phần mềm tốt cần coupling và cohesion thế nào?","Coupling thấp, cohesion cao","Coupling cao, cohesion thấp","Cả hai đều cao","Cả hai đều thấp","Các mô-đun ít phụ thuộc nhau, bên trong mỗi mô-đun gắn kết chặt."],
["Design pattern nào dùng để điều chỉnh giao diện của mô-đun cho phù hợp nhu cầu hiện tại?","Adapter","Decorator","Waterfall","Scrum","Decorator kiểm soát độ phức tạp khi có nhiều tổ hợp hoạt động."],
["Software license là gì?","Thỏa thuận pháp lý cho phép sử dụng mà không chuyển quyền sở hữu","Hợp đồng bán đứt quyền sở hữu phần mềm","Chứng nhận phần mềm không có lỗi","Bằng sáng chế cho thuật toán","Grants certain permissions without transferring ownership."],
["Để được cấp bằng sáng chế (patent), sản phẩm phải chứng minh điều gì?","Mới, dùng được và không hiển nhiên","Miễn phí và có mã nguồn mở","Đã bán cho nhiều khách hàng","Viết bằng ngôn ngữ phổ biến","Quá trình này tốn tiền và thời gian."],
["Copyleft khác copyright ở điểm nào?","Cho phép sửa đổi, chia sẻ nhưng phải giữ nguyên quyền tự do đó","Tác giả giữ toàn quyền kiểm soát","Cấm mọi hình thức chỉnh sửa","Chỉ áp dụng cho phần cứng","Copyright bảo vệ độc quyền của tác giả, copyleft bảo vệ quyền tự do của cộng đồng."],
["Phần mềm cho dùng thử một thời gian hoặc giới hạn tính năng gọi là gì?","Shareware","Freeware","Phần mềm mã nguồn mở","Phần mềm thương mại","Freeware dùng miễn phí, không phải bản dùng thử."],
["GPL là ví dụ của loại nào?","Giấy phép nguồn mở","Bằng sáng chế","Công cụ kiểm thử","Mô hình phát triển phần mềm","Cho phép nghiên cứu, thay đổi và phân phối."]
]}
];
