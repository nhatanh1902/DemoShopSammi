function deleteDb(){
    if(localStorage.getItem('products')!=null){
        localStorage.removeItem('products')
        console.log("ok")
    }
}
deleteDb()
//Khoi tao danh sach san pham
function createProduct() {
  if (localStorage.getItem('products') == null) {
    const products = [
      {
        id: 1,
        status: 1,
        title: `Skin1004 Kem chống nắng Madagascar Centella Air-Fit SunCream Plus 50ml`,
        img: `./assets/img/products/sp1.png`,
        category: `Chăm sóc da`,
        price: 298150,
        desc: `Kem chống nắng Skin1004 Madagascar Centella Air-Fit SunCream Plus là kem chống nắng chiết xuất rau má từ Madagascar. Với thành phần chọn lọc kỹ lưỡng, cùng công thức được nghiên cứu chuyên sâu, đây là sản phẩm có thể phát huy được mọi ưu điểm và cải thiện đáng kể những nhược điểm của một loại kem chống nắng vật lý thông thường.`
      },
      {
        id: 2,
        status: 1,
        title: `Loreal Micellar Water 3-in-1 Refreshing Even For Sensitive Skin 400ml`,
        img: `./assets/img/products/sp2.png`,
        category: `Chăm sóc da`,
        price: 179000,
        desc: `Nước tẩy trang LOréal Micellar Water 3-in-1 Refreshing Even For Sensitive Skin có tác dụng làm sạch, giữ ẩm và dưỡng mềm da. Ngoài ra, sản phẩm giúp lấy đi sạch cặn trang điểm nhưng không làm khô da. Hơn thế, thành phần an toàn, không chứa cồn và công nghệ tiên tiến giúp da giữ nước, thông thoáng, mềm mượt chỉ trong một bước.`
      },
      {
        id: 3,
        status: 1,
        title: `Growus Dầu gội dưỡng tóc Recover Therapy Shampoo For Woman 500ml`,
        img: `./assets/img/products/sp3.jpg`,
        category: `Chăm sóc tóc`,
        price: 123000,
        desc: `Growus Dầu gội Recover Therapy Shampoo For Woman 500ml với nồng độ pH thấp, tương đương nồng độ pH trên da đầu, đảm bảo cân bằng dầu - ẩm, mang lại mái tóc chắc khỏe hơn.`
      },
      {
        id: 4,
        status: 1,
        title: `Dear, Klairs nước hoa hồng Supple Preparation Unscented Toner 180mL`,
        img: `./assets/img/products/sp4.png`,
        category: `Chăm sóc da`,
        price: 290000,
        desc: `Nước hoa hồng không mùi Klairs Supple Preparation Unscented Toner dưỡng ẩm và mềm da chiết xuất từ thực vật, giúp cân bằng độ pH, tăng cường hiệu quả chăm sóc da. Toner có dạng trong suốt, không màu, lỏng, nhẹ, hơi nhớt, thấm rất nhanh trên da. Giúp loại bỏ bụi bẩn và bã nhờn dư thừa trên da sau khi rửa mặt đồng thời cân bằng độ pH để các bước skincare tiếp theo đạt hiệu quả hơn.`
      },
      {
        id: 5,
        status: 1,
        title: `Silcot Bông Tẩy Trang Nhật Bản`,
        img: `./assets/img/products/sp5.webp`,
        category: `Chăm sóc da`,
        price: 36000,
        desc: `Bông Tẩy Trang Nhật Bản Silcot là bông tẩy trang bán chạy hàng đầu Nhật Bản. Trong suốt 10 năm qua, đây là người bạn đồng hành luôn được phụ nữ Nhật tin tưởng. Với chất liệu và thiết kế đặc biệt, đây chắc chắn là lựa chọn "điểm 10" cho bạn trong việc tẩy trang nói riêng và skincare nói chung.`
      },
      {
        id: 6,
        status: 1,
        title: `Bông tẩy trang Jomi 120 miếng`,
        img: `./assets/img/products/sp6.webp`,
        category: ``,
        price: 27000,
        desc: `Bông tẩy trang Jomi xuất xứ từ Nhật Bản, không sử dụng Neodymium và Chromium trong thành phần cấu tạo. Bông tẩy trang Jomi được làm từ 100% cotton thiên nhiên cực mịn, không bị xơ khi tiếp xúc với chất lỏng.`
      },
      {
        id: 7,
        status: 1,
        title: `Avander Mặt nạ giấy tinh chất 25g`,
        img: `./assets/img/products/sp7.webp`,
        category: `Chăm sóc da`,
        price: 10000,
        desc: `Mặt nạ dưỡng sáng da Avander Whitening Mask có thành phần chiết xuất hoàn toàn từ thiên nhiên nhằm cung cấp các dưỡng chất thiết yếu cho làn da của bạn, cấp nước giữ ẩm, tạo lớp màng hàng rào bảo vệ và duy trì da sáng khỏe, mịn màng suốt cả ngày dài. Mặt nạ được sản xuất theo quy trình công nghệ hiện đại, chất liệu cotton thiên nhiên không gây kích ứng khi sử dụng. `
      },
      {
        id: 8,
        status: 1,
        title: `BANOBAGI Mặt Nạ Giấy Stem Cell Vitamin Mask 30g`,
        img: `./assets/img/products/sp8.webp`,
        category: `Chăm sóc da`,
        price: 22000,
        desc: `Mặt Nạ Giấy Banobagi Stem Cell Vitamin Mask chứa hàm lượng vitamin được chiết xuất từ các nguyên liệu thiên nhiên tại đảo Jeju Hàn Quốc như nước khoáng, cây xương rồng, nho... Mặt nạ thế hệ mới này được ví như liều vitamin mạnh hồi sinh những làn da đang thiếu sức sống.`
      },
      {
        id: 9,
        status: 1,
        title: `Sữa dưỡng da tay Kumano Hatomugi 65g`,
        img: `./assets/img/products/sp9.webp`,
        category: `Chăm sóc cơ thể`,
        price: 42000,
        desc: `Kem dưỡng da tay Hatomugi Moisturizing & Conditioning The Hand Cream với thành phần chiết xuất từ hạt ý dĩ giúp cung cấp dưỡng chất và độ ẩm cho da tay, giúp da tay mềm mịn và tươi sáng hơn.`
      },
      {
        id: 10,
        status: 1,
        title: `Beyond Dầu xả Healing Force Scalp Clinic Treatment 500ml`,
        img: `./assets/img/products/sp10.png`,
        category: `Chăm sóc tóc`,
        price: 48000,
        desc: `Beyond Dầu xả Healing Force Scalp Clinic Treatment 500ml là dòng sản phẩm chăm sóc tóc thuần chay với Vegan Biotin cùng phức hợp làm dịu Black Green cho hiệu quả làm sạch gàu và ngăn rụng tóc`
      },
      {
        id: 11,
        status: 1,
        title: `Amani Lược gội đầu dưỡng sinh Botanical oil`,
        img: `./assets/img/products/sp11.png`,
        category: `Phụ kiện`,
        price: 104000,
        desc: `Amani Lược gội đầu dưỡng sinh Botanical oil giúp bạn mát xa da dầu trong lúc gội, mang lại cảm giác thoải mái và ngăn ngừa rụng tóc`
      },
      {
        id: 12,
        status: 1,
        title: `Flormar Cọ trang điểm Contour Brush lông mềm`,
        img: `./assets/img/products/sp12.png`,
        category: `Trang điểm`,
        price: 153000,
        desc: `Cọ tạo khối Flormar Contour Brush có đầu lông dày, đường viền ngắn, vát cong tinh sảo, mang lại độ chính xác cao, ôm sát góc cạnh của khuôn mặt.`
      },
      {
        id: 13,
        status: 1,
        title: `Sunplay Tinh chất chống nắng Skin Aqua Tone Up UV Essence Lavender SPF50+/PA++++ 50g`,
        img: `./assets/img/products/sp13.png`,
        category: `Chăm sóc da`,
        price: 159000,
        desc: `Tinh chất chống nắng hiệu chỉnh sắc da Sunplay Skin Aqua Tone Up UV Essence với 3 tác dụng chỉ trong 1 sản phẩm: khả năng chống nắng cực đỉnh (SPF 50+ PA++++), giữ ẩm và dưỡng sáng da tối ưu (Vitamin C & Vitamin B3) và khả năng hiệu chỉnh sắc da, nâng tone da rạng rỡ.`
      },
      {
        id: 14,
        status: 1,
        title: `Cocoon Tẩy da chết cà phê Đak Lak 200ml`,
        img: `./assets/img/products/sp14.png`,
        category: `Chăm sóc cơ thể`,
        price: 100000,
        desc: `Tẩy da chết Cocoon cà phê Đắk Lắk là sản phẩm được tạo từ những hạt cà phê nguyên chất xay nhuyễn, hòa quyện cùng bơ cacao Tiền Giang giúp loại bỏ tế bào chết hiệu quả, làm đều màu da, mang lại năng lượng, giúp da trở nên mềm mại và rạng rỡ.`
      },
      {
        id: 15,
        status: 1,
        title: `Weilaiya Dầu gội White Truffle Lightness Shampoo 450ml`,
        img: `./assets/img/products/sp15.png`,
        category: `Chăm sóc tóc`,
        price: 540000,
        desc: `Dầu gội Weilaiya White Truffle Lightness Shampoo - Dầu gội phục hồi Weilaiya chứa chiết xuất Nấm Truffle Trắng - một loại siêu thực phẩm giàu dinh dưỡng và quý hiếm trên thế giới giúp bổ sung độ ẩm cho tóc, không xơ gãy tóc, chăm sóc đến tận ngọn tóc.`
      },
      {
        id: 16,
        status: 1,
        title: `TERA20's Mặt nạ Serum Sheet Mask 28ml`,
        img: `./assets/img/products/sp16.png`,
        category: `Chăm sóc da`,
        price: 21,
        desc: `Mặt nạ TERA20's Serum Sheet Mask là một sản phẩm được sinh ra cho việc “làm đẹp” của chị em. Nếu bạn có làn da đẹp và khỏe khoắn thì không thể thiếu sự hình thành của collagen chống lão hoá từ dòng sản phẩm này.
1. Mặt nạ TERA20's Vitamin B5 Serum Sheet Mask`
      },
      {
        id: 17,
        status: 1,
        title: `Chilly Dung dịch vệ sinh Protect Detergente Intimo Anti Odor 200ml`,
        img: `./assets/img/products/sp17.png`,
        category: `Chăm sóc cơ thể`,
        price: 238000,
        desc: `Chilly Dung dịch vệ sinh Protect Detergente Intimo Anti Odor 200ml ngoài công dụng vệ sinh sạch sẽ vùng kín, mang lại cảm giác thỏa mái sau sử dụng, sản phẩm còn hỗ trợ giảm viêm, sưng rát mức độ nhẹ.`
      },
      {
        id: 18,
        status: 1,
        title: `CoCayHoaLa Gel Gội Hữu Cơ Gừng Xả 500g`,
        img: `./assets/img/products/sp18.png`,
        category: `Chăm sóc tóc`,
        price: 273000,
        desc: `CoCayHoaLa Dầu xả Hữu Cơ Gừng Xả giúp cân bằng dầu, vừa dưỡng, vừa phục hồi, cấp ẩm vượt trội giúp nang tóc chắc khỏe dù bị hư tổn nặng nề từ việc nhuộm hay tẩy tóc`
      },
      {
        id: 19,
        status: 1,
        title: `AquaVera Nước rửa tay Liquid Hand Wash 500ml`,
        img: `./assets/img/products/sp19.png`,
        category: `Chăm sóc da`,
        price: 45000,
        desc: `AquaVera Nước rửa tay Liquid Hand Wash nhờ công thức đặc biệt với thành phần chiết xuất hoàn toàn từ thiên nhiên giúp làm sạch da tay nhưng vẫn giữ được độ ẩm cho da tay bạn trở nên mềm mại, mịn màng và tươi mát sau khi sử dụng. Da tay bạn sẽ được bảo vệ và giữ được hương thơm dịu nhẹ. 

`
      },
      {
        id: 20,
        status: 1,
        title: `BBIA Son kem Last Velvet Lip Tint`,
        img: `./assets/img/products/sp20.png`,
        category: `Trang điểm`,
        price: 174000,
        desc: `Son kem BBIA Last Velvet Lip Tint với chất son đậm, bám chặt như nam châm. Chỉ cần thoa 1 lớp là màu sẽ lên rõ và sống động Các phân tử nhỏ liên kết chặt chẽ như phấn giúp che đi những khuyết điểm cho bờ môi tươi tắn và khỏe mạnh. Độ bám màu khủng, không lo trôi son sau nhiều tiếng liền.`
      },
      {
        id: 21,
        status: 1,
        title: `Acnes Giấy thấm dầu Green Tea Oil Remover Paper 100 tờ`,
        img: `./assets/img/products/sp21.png`,
        category: `Phụ kiện`,
        price: 33000,
        desc: `Giấy Thấm Dầu Acnes Oil Remover Paper 100 tờ giúp bạn hút sạch tốt hơn lượng dầu nhờn trên da, giữ da mặt sạch thoáng, không bóng nhờn, từ đó hạn chế được tình trạng da nổi mụn. Với thiết kế hộp giấy có nắp gài tiện dụng và kích thước từng tờ giấy nhỏ gọn, vừa vặn cho lượng dầu trên cả khuôn mặt, bạn có thể dễ dàng sử dụng mọi lúc mọi nơi.

`
      },
      {
        id: 22,
        status: 1,
        title: `Cetaphil Sữa Rửa Mặt Gentle Skin Cleanser 125ml - Mới`,
        img: `./assets/img/products/sp22.png`,
        category: `Chăm sóc da`,
        price: 146000,
        desc: `Sữa rửa mặt Cetaphil Gentle Skin Cleanser với công thức lành tính giúp loại bỏ bụi bẩn một cách nhẹ nhàng. Bên cạnh đó, Cetaphil Skin Cleanser còn không gây bít tắc lỗ chân lông, có khả năng duy trì độ ẩm tự nhiên và phù hợp với mọi loại da, kể cả làn da mỏng manh của bé sơ sinh.

`
      },
      {
        id: 23,
        status: 1,
        title: `Sữa dưỡng thể Kumano Hatomugi`,
        img: `./assets/img/products/sp23.png`,
        category: `Chăm sóc cơ thể`,
        price: 78000,
        desc: `Sữa dưỡng thể Kumano Reihaku Hatomugi chiết xuất từ hạt ý dĩ giúp cung cấp dưỡng chất và độ ẩm cho da, mang đến làn da tươi sáng, mịn màng, đồng thời ngăn ngừa tình trạng khô da và nhăn da.`
      },
      {
        id: 24,
        status: 1,
        title: `Biorica Dầu gội đất sét Clay Shampoo dạng túi 360ml`,
        img: `./assets/img/products/sp24.png`,
        category: `Chăm sóc tóc`,
        price: 154000,
        desc: `Biorica Dầu gội đất sét Clay Shampoo dạng túi 360ml hỗ trợ tối ưu trong việc dưỡng ẩm và làm sạch sâu da đầu, loại bỏ hoàn toàn bã nhờn dư thừa.`
      },
      {
        id: 25,
        status: 1,
        title: `Adiva Gold Nước uống làm đẹp 30ml x 14 chai`,
        img: `./assets/img/products/sp25.png`,
        category: `Chăm sóc cơ thể`,
        price: 599000,
        desc: `Nước uống làm đẹp ADIVA GOLD hứa 100% Bioactive Collagen Peptide được kiểm nghiệm lâm sàng và nhập khẩu từ Đức, giúp bạn giảm căng thẳng, dễ ngủ, nâng cao chất lượng của giấc ngủ, tạo nền tảng để làn da đẹp từ gốc cùng thần thái rạng ngời. 

`
      },
      {
        id: 26,
        status: 1,
        title: `Growus Tẩy da chết da đầu Sea Salt Therapy Scalp Scaler 120g`,
        img: `./assets/img/products/sp26.png`,
        category: `Chăm sóc tóc`,
        price: 283500,
        desc: `Tẩy tế bào chết da đầu Growus Sea Salt Therapy Scalp Scaler giúp loại bỏ bụi bẩn, bã nhờn, giảm gàu và ngứa da đầu, đồng thời cung cấp dưỡng chất cho chân tóc khỏe mạnh. Phù hợp cho da đầu dầu và nhiều gàu.`
      },
      {
        id: 27,
        status: 1,
        title: `Maybelline Fit Me Matte+Poreless SPF22`,
        img: `./assets/img/products/sp27.png`,
        category: `Trang điểm`,
        price: 224640,
        desc: `Kem nền kiềm dầu chống nắng Maybelline Fit Me Matte+Poreless SPF22 là kem nền của Mỹ, với công nghệ Micro Powders hạt phấn siêu nhỏ không dầu, không hương liệu độc quyền cho hiệu ứng mịn lì tự nhiên, tiệp màu da cùng khả năng kiềm dầu hiệu quả cả ngày dài, phù hợp cho da dầu. Bảng màu: #103 Fair, #110 Porcelain, #118 Light Beige, #120 Classic Ivory, #130 Buff Beige. Loại da phù hợp: Da thường, Da hỗn hợp, Da dầu. Giải pháp tình trạng: Da thường xuyên tiết nhờn, đổ dầu; Da có khuyết điểm.`
      },
      {
        id: 28,
        status: 1,
        title: `Combo 2 Horus Khăn khô đa năng Soft Cotton Tissue 80pcs`,
        img: `./assets/img/products/sp28.png`,
        category: `Phụ kiện`,
        price: 82500,
        desc: `Horus Khăn khô đa năng Soft Cotton Tissue 80pcs là khăn giấy đa năng với thành phần an toàn cho cả mẹ bầu và bé. Có thể sử dụng khô hoặc ướt với nhiều công dụng khác nhau trong sinh hoạt hàng ngày. Thiết kế gói rút tiện lợi, chất liệu mềm mịn từ thiên nhiên, không gây bông xơ.`
      },
      {
        id: 29,
        status: 1,
        title: `Dermal Mặt nạ Collagen Essence Mask`,
        img: `./assets/img/products/sp29.png`,
        category: `Chăm sóc da`,
        price: 10500,
        desc: `Mặt nạ Dermal Collagen Essence Mask chứa thành phần chiết xuất từ thiên nhiên, giúp duy trì độ ẩm, loại bỏ tế bào chết và bụi bẩn trên da, hạn chế mụn. Sản phẩm được làm từ sợi cotton thiên nhiên 100%, giúp dưỡng chất thấm sâu và ôm khít bề mặt da, mang đến cảm giác thư giãn và sảng khoái.`
      },
      {
        id: 30,
        status: 1,
        title: `Bio Essence Mặt nạ Bio Water B5 Ultra Hydrating Mask 20ml`,
        img: `./assets/img/products/sp30.png`,
        category: `Chăm sóc da`,
        price: 119000,
        desc: `Mặt nạ Bio Essence Bio Water B5 Ultra Hydrating Mask chứa B5 giúp cấp ẩm sâu cho da, làm mềm mịn và làm dịu da sau những tác động từ môi trường. Chứa chiết xuất từ nước biển sâu và các thành phần dưỡng ẩm, sản phẩm giúp tái tạo độ ẩm, mang lại làn da khỏe mạnh, mềm mịn.`
      },
      {
        id: 31,
        status: 1,
        title: `Eucryl Toothpaste Kem đánh răng tẩy trắng 62g`,
        img: `./assets/img/products/sp31.png`,
        category: `Chăm sóc răng miệng`,
        price: 69000,
        desc: `Kem đánh răng Eucryl có tác dụng tẩy trắng hiệu quả, giúp loại bỏ vết ố vàng và các mảng bám trên răng, mang đến hơi thở thơm mát lâu dài. Thành phần an toàn và nhẹ nhàng cho răng, giúp bảo vệ men răng tối ưu.`
      },
      {
        id: 32,
        status: 1,
        title: `Weilaiya Dầu xả White Truffle Hair Nourishing 450ml`,
        img: `./assets/img/products/sp32.png`,
        category: `Chăm sóc tóc`,
        price: 198000,
        desc: `Dầu xả Weilaiya White Truffle Hair Nourishing 450ml giúp nuôi dưỡng tóc từ gốc đến ngọn, giữ tóc mềm mượt và suôn bóng. Thành phần chiết xuất từ nấm truffle trắng giúp cung cấp dưỡng chất, phục hồi tóc hư tổn và bảo vệ tóc khỏi tác động xấu từ môi trường.`
      },
      {
        id: 33,
        status: 1,
        title: `Anyband Dây thun tóc Small Spring Band`,
        img: `./assets/img/products/sp33.png`,
        category: `Phụ kiện`,
        price: 35000,
        desc: `Dây thun tóc Anyband Small Spring Band giúp giữ tóc gọn gàng, không bị xơ rối, thoải mái và dễ chịu khi sử dụng. Thiết kế nhỏ gọn, dễ dàng mang theo, là phụ kiện không thể thiếu cho mọi cô nàng.`
      },
      {
        id: 34,
        status: 1,
        title: `Nature Republic Mặt nạ dưỡng da Real Nature Avocado Mask Sheet 23ml`,
        img: `./assets/img/products/sp34.png`,
        category: `Chăm sóc da`,
        price: 22000,
        desc: `Mặt nạ dưỡng da Nature Republic Real Nature Avocado Mask Sheet chứa chiết xuất từ quả bơ, giúp cấp ẩm, nuôi dưỡng da mềm mại và ngăn ngừa lão hóa. Làm dịu da, cung cấp dưỡng chất, mang lại làn da căng mịn và tươi sáng.`
      },
      {
        id: 35,
        status: 1,
        title: `Verites Nước hoa`,
        img: `./assets/img/products/sp35.png`,
        category: `Chăm sóc cơ thể`,
        price: 290000,
        desc: `Nước hoa Verites mang đến mùi hương sang trọng, quyến rũ, thích hợp cho cả ngày lẫn đêm. Với các thành phần hương liệu cao cấp, sản phẩm giúp bạn tỏa sáng và tự tin hơn mỗi ngày. Hương thơm lâu dài và dễ chịu.`
      },
      {
        id: 36,
        status: 1,
        title: `Dr.G Bộ sản phẩm chăm sóc toàn diện Skincare kit for sensitive and acne skin`,
        img: `./assets/img/products/sp36.png`,
        category: `Chăm sóc da`,
        price: 500000,
        desc: `Bộ sản phẩm bao gồm 3 bước chăm sóc toàn diện cho làn da mụn nhạy cảm, dựa trên triết lý 3 bước từ chuyên gia Dr.G, loại bỏ các bước cần thiết để hạn chế kích ứng, chỉ tập trung vào những bước da cần, gồm: Làm sạch - Dưỡng ẩm - Chống nắng.`
      },
      {
        id: 37,
        status: 1,
        title: `BBIA Son kem Last Velvet Lip Tint`,
        img: `./assets/img/products/sp37.png`,
        category: `Trang điểm`,
        price: 174000,
        desc: `Son kem BBIA với chất son mịn lì, bền màu, mang lại đôi môi quyến rũ suốt cả ngày dài.`
      },
      {
        id: 38,
        status: 1,
        title: `Sữa rửa mặt Cetaphil Daily Facial Cleanser 236ml`,
        img: `./assets/img/products/sp38.png`,
        category: `Chăm sóc da`,
        price: 275000,
        desc: `Sữa rửa mặt Cetaphil là sản phẩm làm sạch da nhẹ nhàng, không gây kích ứng, phù hợp với mọi loại da, giúp giữ độ ẩm tự nhiên cho da.`
      },
      {
        id: 39,
        status: 1,
        title: `Shiseido Perfect Whip Foam 150g`,
        img: `./assets/img/products/sp39.png`,
        category: `Chăm sóc da`,
        price: 320000,
        desc: `Sữa rửa mặt Shiseido giúp làm sạch sâu, loại bỏ bụi bẩn và dầu thừa mà không làm khô da, mang lại làn da mềm mại và sáng mịn.`
      },
      {
        id: 40,
        status: 1,
        title: `HORUS Khăn khô đa năng Soft Cotton Tissue 80pcs`,
        img: `./assets/img/products/sp40.png`,
        category: `Phụ kiện`,
        price: 169000,
        desc: `Khăn khô đa năng HORUS với chất liệu cotton mềm mại, có thể sử dụng cho cả gia đình, phù hợp cho nhiều mục đích khác nhau.`
      },
      {
        id: 41,
        status: 1,
        title: `La Roche-Posay Sữa Rửa Mặt Purifying Foaming Gel For Oily Sensitive Skin 50ml`,
        img: `./assets/img/products/sp41.png`,
        category: `Chăm sóc da`,
        price: 115000,
        desc: `Sữa rửa mặt La Roche-Posay giúp làm sạch sâu, loại bỏ dầu thừa mà không gây khô da, phù hợp cho da dầu và nhạy cảm.`
      },
      {
        id: 42,
        status: 1,
        title: `Bioderma Nước tẩy trang Sensibio H2O 500ml`,
        img: `./assets/img/products/sp42.png`,
        category: `Chăm sóc da`,
        price: 463250,
        desc: `Nước tẩy trang Bioderma giúp loại bỏ bụi bẩn và lớp trang điểm một cách nhẹ nhàng, không gây kích ứng da.`
      },
      {
        id: 43,
        status: 1,
        title: `Dr.G Kem chống nắng Green Mild Up Sun+ 50ml`,
        img: `./assets/img/products/sp43.png`,
        category: `Chăm sóc da`,
        price: 360500,
        desc: `Kem chống nắng Dr.G với chỉ số SPF50+, bảo vệ da khỏi tác hại của tia UV, đồng thời cung cấp dưỡng chất cho da.`
      },
      {
        id: 44,
        status: 1,
        title: `Isntree Gel Chống Nắng Hyaluronic Acid Watery Sun Gel 50ml`,
        img: `./assets/img/products/sp44.png`,
        category: `Chăm sóc da`,
        price: 378000,
        desc: `Gel chống nắng Isntree với thành phần Hyaluronic Acid giúp cấp ẩm cho da, bảo vệ da khỏi tia UV mà không gây nhờn rít.`
      },
      {
        id: 45,
        status: 1,
        title: `Isntree Kem Chống Nắng Hyaluronic Acid Natural Sun Cream 50ml`,
        img: `./assets/img/products/sp45.png`,
        category: `Chăm sóc da`,
        price: 378000,
        desc: `Kem chống nắng Isntree với thành phần tự nhiên, bảo vệ da hiệu quả và cung cấp độ ẩm cần thiết.`
      },
      {
        id: 46,
        status: 1,
        title: `Maybelline Fit Me Matte+Poreless SPF22`,
        img: `./assets/img/products/sp46.png`,
        category: `Trang điểm`,
        price: 224640,
        desc: `Kem nền kiềm dầu chống nắng Maybelline Fit Me Matte+Poreless SPF22 là kem nền của Mỹ, với công nghệ Micro Powders hạt phấn siêu nhỏ không dầu, không hương liệu độc quyền cho hiệu ứng mịn lì tự nhiên, tiệp màu da cùng khả năng kiềm dầu hiệu quả cả ngày dài, phù hợp cho da dầu.`
      },
      {
        id: 47,
        status: 1,
        title: `BOM Kem dưỡng mắt Peptide Power Eye Cream 30g`,
        img: `./assets/img/products/sp47.png`,
        category: `Chăm sóc da`,
        price: 398000,
        desc: `Kem dưỡng mắt BOM với thành phần Peptide giúp giảm quầng thâm và bọng mắt, mang lại vùng da mắt tươi sáng.`
      },
      {
        id: 48,
        status: 1,
        title: `BOM Kem lót Make Up Fit Primer`,
        img: `./assets/img/products/sp48.png`,
        category: `Trang điểm`,
        price: 390400,
        desc: `Kem lót BOM giúp tạo nền mịn màng, giữ lớp trang điểm lâu trôi và làm sáng da.`
      },
      {
        id: 49,
        status: 1,
        title: `9 Wishes Kem chống nắng Sun Moisturizer SPF 50+ PA+++ 50ml`,
        img: `./assets/img/products/sp49.png`,
        category: `Chăm sóc da`,
        price: 241200,
        desc: `Kem chống nắng 9 Wishes kết hợp giữa kem dưỡng và chống nắng, bảo vệ da hiệu quả và cung cấp độ ẩm.`
      },
      {
        id: 50,
        status: 1,
        title: `Cocoon Sữa chống nắng bí đao Winter Melon Sun Fluid 50ml`,
        img: `./assets/img/products/sp50.png`,
        category: `Chăm sóc da`,
        price: 351000,
        desc: `Sữa chống nắng Cocoon với chiết xuất bí đao, bảo vệ da khỏi tia UV và cung cấp dưỡng chất tự nhiên.`
      },
      {
        id: 51,
        status: 1,
        title: `Anessa Kem chống nắng Perfect UV Sunscreen Skincare Milk`,
        img: `./assets/img/products/sp51.png`,
        category: `Chăm sóc da`,
        price: 415000,
        desc: `Kem chống nắng Anessa SPF50+ PA++++ bảo vệ da tối ưu, chống nước và kiềm dầu.`
      },
      {
        id: 52,
        status: 1,
        title: `Tsubaki Dầu gội phục hồi tóc hư tổn Premium Repair Shampoo`,
        img: `./assets/img/products/sp52.png`,
        category: `Chăm sóc tóc`,
        price: 230000,
        desc: `Dầu gội Tsubaki với công nghệ thẩm thấu sâu giúp phục hồi tóc hư tổn, khô xơ và gãy rụng, mang lại mái tóc mềm mượt, chắc khỏe.`
      },
      {
        id: 53,
        status: 1,
        title: `Vaseline Sữa dưỡng thể Healthy Bright Gluta-Hya`,
        img: `./assets/img/products/sp53.png`,
        category: `Chăm sóc cơ thể`,
        price: 125000,
        desc: `Sữa dưỡng thể Vaseline giúp dưỡng trắng sáng da từ sâu bên trong, làm mờ thâm sạm, cấp ẩm và bảo vệ da trước tác hại từ môi trường.`
      },
      {
        id: 54,
        status: 1,
        title: `3CE Son thỏi Velvet Lip Tint`,
        img: `./assets/img/products/sp54.png`,
        category: `Trang điểm`,
        price: 295000,
        desc: `Son thỏi 3CE chất son lì mịn, lên màu chuẩn và lâu trôi, bảng màu đa dạng phù hợp với nhiều phong cách trang điểm.`
      },
      {
        id: 55,
        status: 1,
        title: `Foreo Lược massage da đầu Scalp Care Brush`,
        img: `./assets/img/products/sp55.png`,
        category: `Phụ kiện`,
        price: 198000,
        desc: `Lược massage Foreo giúp làm sạch da đầu sâu hơn khi gội, đồng thời kích thích tuần hoàn máu, giảm stress và rụng tóc.`
      },
      {
        id: 56,
        status: 1,
        title: `Some By Mi Sữa rửa mặt AHA-BHA-PHA 30 Days Miracle`,
        img: `./assets/img/products/sp56.png`,
        category: `Chăm sóc da`,
        price: 145000,
        desc: `Sữa rửa mặt dịu nhẹ với 3 loại acid AHA-BHA-PHA hỗ trợ làm sạch sâu, kháng viêm, giảm mụn và làm sáng da.`
      },
      {
        id: 57,
        status: 1,
        title: `Kerasys Dầu xả phục hồi tóc hư tổn Salon Care Conditioner`,
        img: `./assets/img/products/sp57.png`,
        category: `Chăm sóc tóc`,
        price: 168000,
        desc: `Dầu xả Kerasys chứa protein và dưỡng chất từ thiên nhiên giúp phục hồi tóc yếu, khô rối và chẻ ngọn hiệu quả.`
      },
      {
        id: 58,
        status: 1,
        title: `Purité Sữa tắm tinh dầu Olive & Hoa Anh Đào`,
        img: `./assets/img/products/sp58.png`,
        category: `Chăm sóc cơ thể`,
        price: 85000,
        desc: `Sữa tắm với chiết xuất từ Olive và Hoa Anh Đào giúp làm sạch nhẹ nhàng, dưỡng ẩm và lưu hương thơm ngát trên da.`
      },
      {
        id: 59,
        status: 1,
        title: `Innisfree Phấn nước Long Wear Cushion SPF50+`,
        img: `./assets/img/products/sp59.png`,
        category: `Trang điểm`,
        price: 310000,
        desc: `Phấn nước Innisfree kiềm dầu tốt, che phủ tự nhiên, chống nắng hiệu quả với SPF50+, phù hợp cho da hỗn hợp và da dầu.`
      },
      {
        id: 60,
        status: 1,
        title: `Miniso Cọ rửa mặt Silicon Soft Brush`,
        img: `./assets/img/products/sp60.png`,
        category: `Phụ kiện`,
        price: 45000,
        desc: `Cọ rửa mặt làm từ silicon cao cấp, mềm mại giúp làm sạch sâu mà không gây tổn thương hay kích ứng da.`
      }
    ];

    localStorage.setItem('products', JSON.stringify(products));
  }
}




// Create admin account 
function createAdminAccount() {
    let accounts = localStorage.getItem("accounts");
    if (!accounts) {
        accounts = [];
        
        accounts.push({
            fullname: "Trương Nhật Anh",
            phone: "0123456789",
            password: "123456",
            address: '',
            email: '',
            status: 1,
            join: new Date(),
            cart: [],
            userType: 1
        })
        localStorage.setItem('accounts', JSON.stringify(accounts));
    }
}

window.onload = createProduct();
window.onload = createAdminAccount();