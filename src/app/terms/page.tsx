export default function TermsPage() {
  const sections = [
    {
      title: "Điều khoản chung",
      content: "Chúng tôi có quyền cập nhật hoặc thay đổi các điều khoản và điều kiện này bất cứ lúc nào mà không cần thông báo trước. Việc bạn tiếp tục sử dụng website sau khi có thay đổi đồng nghĩa với việc bạn đồng ý tuân theo các điều khoản mới. Vì lý do này, chúng tôi khuyến khích bạn xem lại các điều khoản này mỗi khi sử dụng dịch vụ.",
    },
    {
      title: "Phạm vi dịch vụ",
      content: "Precision Atelier cung cấp dịch vụ thiết kế và phát triển phần mềm theo yêu cầu. Các tính năng được mô tả trên website có thể thay đổi tùy theo từng thời điểm. Chúng tôi nỗ lực để mô tả chính xác nhất các dịch vụ, tuy nhiên không đảm bảo rằng tất cả thông tin trên website đều hoàn toàn chính xác tại mọi thời điểm.",
    },
    {
      title: "Giới hạn trách nhiệm",
      content: "Precision Atelier không chịu trách nhiệm cho bất kỳ thiệt hại gián tiếp, đặc biệt, ngẫu nhiên hoặc hậu quả nào phát sinh từ việc sử dụng hoặc không thể sử dụng dịch vụ. Giới hạn trách nhiệm này không áp dụng trong phạm vi bị cấm bởi pháp luật Việt Nam.",
    },
    {
      title: "Quyền sở hữu trí tuệ",
      content: "Tất cả nội dung trên website bao gồm văn bản, hình ảnh, thiết kế, logo và phần mềm đều thuộc quyền sở hữu của Precision Atelier. Nghiêm cấm sao chép, phân phối hoặc sử dụng lại bất kỳ nội dung nào mà không có sự đồng ý bằng văn bản từ chúng tôi.",
    },
    {
      title: "Tài khoản người dùng",
      content: "Bạn có trách nhiệm bảo mật thông tin tài khoản và mật khẩu của mình. Bạn đồng ý chịu trách nhiệm cho tất cả hoạt động xảy ra dưới tài khoản của bạn. Chúng tôi có quyền từ chối dịch vụ, chấm dứt tài khoản hoặc hủy đơn hàng trong trường hợp vi phạm điều khoản.",
    },
    {
      title: "Thanh toán và hoàn tiền",
      content: "Thanh toán được chia theo từng giai đoạn của dự án. Đặt cọc 30% khi bắt đầu, 40% khi bàn giao bản demo, và 30% còn lại khi hoàn thành. Chúng tôi cam kết hoàn tiền 100% phần đặt cọc nếu bạn không hài lòng với bản thiết kế đầu tiên trong vòng 7 ngày. Sau giai đoạn thiết kế, chính sách hoàn tiền sẽ theo hợp đồng cụ thể giữa hai bên.",
    },
    {
      title: "Bảo mật thông tin",
      content: "Chúng tôi cam kết bảo mật tuyệt đối thông tin doanh nghiệp và dữ liệu dự án của khách hàng. Thông tin của bạn chỉ được sử dụng cho mục đích phục vụ dự án và sẽ không được chia sẻ cho bất kỳ bên thứ ba nào mà không có sự đồng ý của bạn. Dữ liệu được mã hóa và lưu trữ trên hệ thống bảo mật cao.",
    },
    {
      title: "Chính sách bảo hành",
      content: "Sau khi bàn giao dự án, chúng tôi cung cấp 3 tháng bảo hành miễn phí bao gồm sửa lỗi phần mềm và hướng dẫn sử dụng. Bảo hành không bao gồm các thay đổi tính năng mới, thay đổi thiết kế hoặc sự cố do bên thứ ba gây ra. Sau thời gian bảo hành, khách hàng có thể ký hợp đồng bảo trì hàng tháng.",
    },
    {
      title: "Liên hệ",
      content: "Nếu bạn có bất kỳ câu hỏi nào về các điều khoản và điều kiện này, vui lòng liên hệ qua email hello@precision-atelier.com hoặc gọi (028) 3812 4567. Địa chỉ: Tầng 5, Tòa nhà Innovation Hub, 123 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh.",
    },
  ];

  return (
    <main style={{ paddingTop: 120 }}>
      {/* Page title */}
      <div className="py-10 text-center">
        <h1 className="text-[42px] font-semibold text-[#171c22] tracking-tight">Điều khoản & Điều kiện</h1>
      </div>

      {/* Content */}
      <section className="pb-24">
        <div className="max-w-[860px] mx-auto px-[15px] lg:px-[40px]">
          <div className="space-y-10">
            {sections.map((s, i) => (
              <div key={i}>
                <h2 className="text-lg font-semibold text-[#171c22] mb-4">{s.title}</h2>
                <p className="text-[15px] leading-[1.9] text-[#555]">{s.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
