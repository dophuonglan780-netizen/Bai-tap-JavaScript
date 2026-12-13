
// Họ tên: Nguyễn Văn A - MSV: 12345678

/*
    Bài 10: Ứng dụng tính tiền giỏ hàng TMĐT tự động
    Tệp JavaScript ngoài: giohang.js
*/

// 1. Khai báo biến toàn cục lưu đơn giá sản phẩm
var giaSP1 = 450000;
var giaSP2 = 250000;
var giaSP3 = 890000;

// Hàm định dạng tiền Việt Nam
function DinhDangTien(soTien) {
    return soTien.toLocaleString("vi-VN") + "đ";
}

// 2. Hàm đọc và kiểm tra số lượng
function docSoLuong(id) {

    var giaTri = document.getElementById(id).value.trim();
    var soLuong = parseInt(giaTri);

    if (giaTri === "" || isNaN(soLuong) ||
        soLuong < 0 || !/^\d+$/.test(giaTri)) {

        alert("Số lượng phải là số nguyên không âm!");

        document.getElementById(id).value = 1;

        return 1;
    }

    return soLuong;
}

// 3. Hàm cập nhật giỏ hàng
function CapNhatGioHang() {

    // Đọc số lượng của 3 sản phẩm
    var sl1 = docSoLuong("sl1");
    var sl2 = docSoLuong("sl2");
    var sl3 = docSoLuong("sl3");

    // Tính thành tiền từng sản phẩm
    var tien1 = giaSP1 * sl1;
    var tien2 = giaSP2 * sl2;
    var tien3 = giaSP3 * sl3;

    // Hiển thị thành tiền từng dòng
    document.getElementById("tt1").value = DinhDangTien(tien1);
    document.getElementById("tt2").value = DinhDangTien(tien2);
    document.getElementById("tt3").value = DinhDangTien(tien3);

    // Tính tổng tiền hàng
    var tamTinh = tien1 + tien2 + tien3;

    document.getElementById("tamtinh").value =
        DinhDangTien(tamTinh);

    // Tính phí vận chuyển
    var phiVanChuyen = (tamTinh >= 500000) ? 0 : 30000;

    document.getElementById("phivanchuyen").value =
        phiVanChuyen === 0
        ? "0đ (Miễn phí)"
        : DinhDangTien(phiVanChuyen);

    // Lấy mã giảm giá
    var maGiamGia = document.getElementById("magiamgia").value;

    var giamGia = tamTinh * parseFloat(maGiamGia);

    document.getElementById("giamgia").value =
        "-" + DinhDangTien(giamGia);

    // Tính tổng thanh toán
    var tongThanhToan = tamTinh + phiVanChuyen - giamGia;

    document.getElementById("tongthanhtoan").value =
        DinhDangTien(tongThanhToan);

    // Lưu tổng tiền để xác nhận đặt hàng
    return tongThanhToan;
}

// 4. Hàm xác nhận đặt hàng
function XacNhanDatHang() {

    var tongTien = CapNhatGioHang();

    // Lấy phương thức thanh toán
    var phuongThuc = document.querySelector(
        'input[name="thanhtoan"]:checked'
    ).value;

    // Hiển thị hộp thoại xác nhận
    var xacNhan = confirm(
        "XÁC NHẬN ĐẶT HÀNG\n\n" +
        "Tổng thanh toán: " + DinhDangTien(tongTien) +
        "\nPhương thức thanh toán: " + phuongThuc +
        "\n\nBạn có chắc chắn muốn đặt hàng không?"
    );

    if (xacNhan) {
        alert(
            "Đặt hàng thành công!\n" +
            "Cảm ơn bạn đã mua hàng tại APD Shop."
        );
    }
}
