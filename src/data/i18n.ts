import { Locale } from "@/components/i18n/LanguageProvider";

export const uiDictionary: Record<
  Locale,
  {
    nav: {
      home: string;
      projects: string;
      services: string;
      about: string;
      contact: string;
      letsTalk: string;
    };
    hero: {
      eyebrow: string;
      headlineLine1: string;
      headlineLine2: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      cardProductLabel: string;
      cardProductTitle: string;
      cardAiLabel: string;
      cardAiTitle: string;
    };
    intro: {
      eyebrow: string;
      heading: string;
      body: string;
      pillars: { code: string; title: string; description: string }[];
    };
    featured: {
      eyebrow: string;
      title: string;
      description: string;
      viewAll: (count: number) => string;
      viewProject: string;
    };
    capabilities: {
      eyebrow: string;
      title: string;
      description: string;
      exploreServices: string;
      serviceDetails: string;
    };
    approach: {
      eyebrow: string;
      title: string;
      description: string;
      steps: { number: string; title: string; description: string }[];
    };
    techStack: {
      eyebrow: string;
      title: string;
      description: string;
    };
    cta: {
      eyebrow: string;
      headlineLine1: string;
      headlineLine2: string;
      description: string;
      buttonText: string;
    };
    footer: {
      description: string;
      navigationTitle: string;
      servicesTitle: string;
      contactTitle: string;
      rights: string;
      tagline: string;
    };
    projectsPage: {
      eyebrow: string;
      title: string;
      description: string;
      featuredBadge: string;
      readCaseStudy: string;
      allLabel: (count: number) => string;
      searchPlaceholder: string;
      emptyTitle: string;
      emptyDesc: string;
      resetFilters: string;
      viewDetails: string;
    };
    projectDetail: {
      backToProjects: string;
      visitLive: string;
      overviewLabel: string;
      clientLabel: string;
      challengeLabel: string;
      challengeTitle: string;
      solutionLabel: string;
      solutionTitle: string;
      featuresLabel: string;
      featuresTitle: string;
      stackLabel: string;
      stackTitle: string;
      galleryLabel: string;
      galleryTitle: string;
      processLabel: string;
      processTitle: string;
      stepPrefix: string;
      outcomeLabel: string;
      outcomeTitle: string;
      relatedTitle: string;
      viewAll: string;
      viewCaseStudy: string;
    };
    servicesPage: {
      eyebrow: string;
      title: string;
      description: string;
      servicePrefix: string;
      problemsTitle: string;
      capabilitiesTitle: string;
      processTitle: string;
      relatedLabel: string;
    };
    aboutPage: {
      eyebrow: string;
      headline: string;
      intro: string;
      storyLabel: string;
      storyParagraphs: string[];
      visionTitle: string;
      visionText: string;
      missionTitle: string;
      missionText: string;
      valuesEyebrow: string;
      valuesTitle: string;
      values: { number: string; title: string; description: string }[];
      philosophyEyebrow: string;
      philosophyTitle: string;
      philosophyItems: { label: string; detail: string }[];
    };
    contactPage: {
      eyebrow: string;
      title: string;
      description: string;
      directChannels: string;
      emailLabel: string;
      phoneLabel: string;
      addressLabel: string;
      socialLabel: string;
      form: {
        name: string;
        namePlaceholder: string;
        email: string;
        emailPlaceholder: string;
        company: string;
        optional: string;
        companyPlaceholder: string;
        projectType: string;
        message: string;
        messagePlaceholder: string;
        submit: string;
        submitting: string;
        successTitle: string;
        sendAnother: string;
        errName: string;
        errEmail: string;
        errMessage: string;
        errNetwork: string;
      };
    };
    notFound: {
      eyebrow: string;
      title: string;
      description: string;
      backHome: string;
      exploreProjects: string;
    };
  }
> = {
  vi: {
    nav: {
      home: "Trang chủ",
      projects: "Dự án",
      services: "Dịch vụ",
      about: "Giới thiệu",
      contact: "Liên hệ",
      letsTalk: "Trao đổi ngay",
    },
    hero: {
      eyebrow: "KISON SOFTWARE — XƯỞNG PHÁT TRIỂN SẢN PHẨM SỐ",
      headlineLine1: "KIẾN TẠO SẢN PHẨM SỐ.",
      headlineLine2: "ĐỊNH HÌNH TƯƠNG LAI.",
      description:
        "Chúng tôi thiết kế và phát triển phần mềm, nền tảng số và giải pháp công nghệ giúp biến những ý tưởng tham vọng thành sản phẩm thực tế có giá trị.",
      primaryCta: "Khám phá dự án",
      secondaryCta: "Về KISON SOFTWARE",
      cardProductLabel: "01 / Sản phẩm",
      cardProductTitle: "Nền tảng Web & Mobile",
      cardAiLabel: "02 / Trí tuệ nhân tạo",
      cardAiTitle: "AI & Tự động hóa",
    },
    intro: {
      eyebrow: "CHÚNG TÔI LÀ AI",
      heading: "Công nghệ có mục đích. Đổi mới tạo tác động.",
      body: "Tại KISON SOFTWARE, kỹ thuật phần mềm không bao giờ chỉ là viết mã. Chúng tôi đồng hành cùng nhà sáng lập, doanh nghiệp và nhà sáng tạo nội dung để xây dựng sản phẩm hữu ích, mở rộng bền vững và vận hành tin cậy.",
      pillars: [
        {
          code: "01",
          title: "Kỹ thuật lấy sản phẩm làm gốc",
          description:
            "Mọi quyết định kiến trúc đều hướng tới quy trình người dùng thực tế, khả năng bảo trì và phát triển dài hạn.",
        },
        {
          code: "02",
          title: "Thiết kế tối giản & Rõ ràng",
          description:
            "Ưu tiên phân cấp typography mạch lạc, khoảng trắng hợp lý và giao diện trực quan thay vì chi tiết thừa.",
        },
        {
          code: "03",
          title: "Sẵn sàng mở rộng",
          description:
            "Từ MVP khởi đầu đến hệ thống AI và nền tảng real-time tải cao, cấu trúc mã nguồn luôn được chuẩn hóa để mở rộng.",
        },
      ],
    },
    featured: {
      eyebrow: "DỰ ÁN TIÊU BIỂU",
      title: "Sản phẩm & Nền tảng đã triển khai",
      description:
        "Tuyển chọn các sản phẩm phần mềm, nền tảng thương mại, gaming và hệ thống tự động hóa AI do KISON SOFTWARE xây dựng.",
      viewAll: (count) => `Xem tất cả ${count} dự án`,
      viewProject: "Xem chi tiết",
    },
    capabilities: {
      eyebrow: "NĂNG LỰC CỐT LÕI",
      title: "Phát triển phần mềm & Thiết kế toàn diện",
      description:
        "Sáu lĩnh vực chuyên môn giúp đưa sản phẩm số từ chiến lược ban đầu đến vận hành ổn định.",
      exploreServices: "Xem tất cả dịch vụ",
      serviceDetails: "Chi tiết dịch vụ",
    },
    approach: {
      eyebrow: "QUY TRÌNH LÀM VIỆC",
      title: "Quy trình bài bản từ Ý tưởng đến Vận hành",
      description:
        "Năm giai đoạn triển khai minh bạch giúp kiểm soát chất lượng kỹ thuật và tiến độ ở từng cột mốc.",
      steps: [
        {
          number: "01",
          title: "Khám phá (Discover)",
          description:
            "Tìm hiểu mục tiêu kinh doanh, luồng người dùng, bài toán kỹ thuật và cơ hội sản phẩm.",
        },
        {
          number: "02",
          title: "Chiến lược (Strategize)",
          description:
            "Hoạch định kiến trúc hệ thống, mô hình dữ liệu, công nghệ phù hợp và lộ trình bàn giao.",
        },
        {
          number: "03",
          title: "Thiết kế (Design)",
          description:
            "Xây dựng cấu trúc thông tin, hệ thống thiết kế và giao diện responsive tối ưu trải nghiệm.",
        },
        {
          number: "04",
          title: "Phát triển (Develop)",
          description:
            "Lập trình sạch, phân tách module rõ ràng, kiểm soát kiểu dữ liệu chặt chẽ và tối ưu hiệu năng.",
        },
        {
          number: "05",
          title: "Ra mắt & Cải tiến",
          description:
            "Triển khai ổn định, theo dõi vận hành thực tế và liên tục nâng cấp theo phản hồi người dùng.",
        },
      ],
    },
    techStack: {
      eyebrow: "CÔNG NGHỆ SỬ DỤNG",
      title: "Nền tảng công nghệ tin cậy",
      description:
        "Chúng tôi lựa chọn các công nghệ hiện đại, ổn định và phù hợp nhất với yêu cầu hiệu năng của từng sản phẩm.",
    },
    cta: {
      eyebrow: "BẮT ĐẦU DỰ ÁN",
      headlineLine1: "BẠN CÓ Ý TƯỞNG?",
      headlineLine2: "HÃY CÙNG XÂY DỰNG NGAY.",
      description:
        "Dù bạn đang muốn ra mắt sản phẩm mới, tự động hóa quy trình hay nâng cấp nền tảng hiện có, đội ngũ KISON SOFTWARE luôn sẵn sàng đồng hành.",
      buttonText: "Bắt đầu trao đổi",
    },
    footer: {
      description:
        "KISON SOFTWARE thiết kế và phát triển phần mềm, nền tảng số và giải pháp tự động hóa thông minh, biến ý tưởng thành sản phẩm vận hành thực tế.",
      navigationTitle: "Điều hướng",
      servicesTitle: "Dịch vụ",
      contactTitle: "Liên hệ",
      rights: "Bảo lưu mọi quyền.",
      tagline: "PHÁT TRIỂN VỚI ĐỘ CHÍNH XÁC CAO — HÀ NỘI, VIỆT NAM",
    },
    projectsPage: {
      eyebrow: "DANH MỤC DỰ ÁN",
      title: "Sản phẩm & Nền tảng xây dựng cho thực tế",
      description:
        "Khám phá các dự án của KISON SOFTWARE trên nhiều lĩnh vực: Web, Mobile, Thương mại điện tử, Gaming, AI Video và Công cụ nội bộ.",
      featuredBadge: "Dự án nổi bật",
      readCaseStudy: "Đọc Case Study",
      allLabel: (count) => `Tất cả (${count})`,
      searchPlaceholder: "Tìm tên dự án hoặc công nghệ...",
      emptyTitle: "Không tìm thấy dự án phù hợp",
      emptyDesc:
        "Thử xóa từ khóa tìm kiếm hoặc chọn danh mục khác để xem thêm các sản phẩm của KISON SOFTWARE.",
      resetFilters: "Đặt lại bộ lọc",
      viewDetails: "Xem chi tiết",
    },
    projectDetail: {
      backToProjects: "Quay lại danh sách dự án",
      visitLive: "Truy cập sản phẩm",
      overviewLabel: "01 / TỔNG QUAN DỰ ÁN",
      clientLabel: "Khách hàng",
      challengeLabel: "02 / THÁCH THỨC",
      challengeTitle: "Bài toán & Ràng buộc",
      solutionLabel: "03 / GIẢI PHÁP",
      solutionTitle: "Hướng tiếp cận kỹ thuật",
      featuresLabel: "04 / TÍNH NĂNG CHÍNH",
      featuresTitle: "Năng lực cốt lõi của sản phẩm",
      stackLabel: "05 / CÔNG NGHỆ",
      stackTitle: "Kiến trúc & Công cụ",
      galleryLabel: "06 / GIAO DIỆN HỆ THỐNG",
      galleryTitle: "Các phân hệ giao diện sản phẩm",
      processLabel: "07 / QUY TRÌNH THỰC HIỆN",
      processTitle: "Cách chúng tôi triển khai",
      stepPrefix: "BƯỚC",
      outcomeLabel: "08 / KẾT QUẢ DỰ ÁN",
      outcomeTitle: "Tổng kết bàn giao",
      relatedTitle: "Dự án liên quan",
      viewAll: "Xem tất cả dự án",
      viewCaseStudy: "Xem Case Study",
    },
    servicesPage: {
      eyebrow: "DỊCH VỤ CỦA CHÚNG TÔI",
      title: "Năng lực kỹ thuật xoay quanh bài toán thực tế",
      description:
        "Từ website doanh nghiệp, ứng dụng di động đến hệ thống AI tự động hóa, KISON SOFTWARE đồng hành trọn vẹn vòng đời phát triển phần mềm.",
      servicePrefix: "DỊCH VỤ",
      problemsTitle: "Bài toán giải quyết",
      capabilitiesTitle: "Năng lực kỹ thuật",
      processTitle: "Quy trình triển khai",
      relatedLabel: "Dự án liên quan:",
    },
    aboutPage: {
      eyebrow: "VỀ KISON SOFTWARE",
      headline: "Kỹ thuật chuẩn mực. Sản phẩm có giá trị thực.",
      intro:
        "KISON SOFTWARE (KS) là đơn vị phát triển phần mềm và công nghệ tập trung vào xây dựng sản phẩm số thực tiễn, nền tảng tùy biến và công cụ tự động hóa thông minh.",
      storyLabel: "01 / CÂU CHUYỆN THƯƠNG HIỆU",
      storyParagraphs: [
        "KISON SOFTWARE được hình thành từ một nguyên tắc đơn giản: phần mềm tốt phải giải quyết đúng vấn đề một cách gọn gàng, không rườm rà.",
        "Qua các dự án từ nền tảng web, ứng dụng di động, hệ sinh thái gaming đến công cụ tạo video AI, chúng tôi kết hợp nền tảng kỹ thuật vững chắc với trải nghiệm người dùng chỉn chu.",
        "Thay vì dùng các mẫu rập khuôn, mỗi sản phẩm đều được thiết kế kiến trúc và giao diện riêng phù hợp với đúng đối tượng sử dụng.",
      ],
      visionTitle: "Tầm nhìn (Vision)",
      visionText:
        "Trở thành đối tác công nghệ tin cậy, được biết đến qua những sản phẩm số ổn định, hiệu quả và tạo giá trị rõ ràng cho doanh nghiệp lẫn nhà sáng tạo.",
      missionTitle: "Sứ mệnh (Mission)",
      missionText:
        "Biến ý tưởng tham vọng thành phần mềm hoàn chỉnh — kết hợp kiến trúc sạch, thiết kế lấy con người làm trung tâm và tự động hóa thực tiễn.",
      valuesEyebrow: "GIÁ TRỊ CỐT LÕI",
      valuesTitle: "Nguyên tắc định hướng mọi sản phẩm",
      values: [
        {
          number: "01",
          title: "Rõ ràng hơn phức tạp",
          description:
            "Loại bỏ sự rườm rà trong cả mã nguồn lẫn giao diện để sản phẩm luôn dễ dùng và dễ bảo trì.",
        },
        {
          number: "02",
          title: "Chính trực kỹ thuật",
          description:
            "Xây dựng với type-safety, cấu trúc tách bạch và giải pháp trung thực — không đánh đổi độ ổn định.",
        },
        {
          number: "03",
          title: "Đổi mới có mục đích",
          description:
            "Ứng dụng AI, real-time và công nghệ mới vào đúng nơi mang lại hiệu quả thực sự cho người dùng.",
        },
        {
          number: "04",
          title: "Đồng hành chặt chẽ",
          description:
            "Làm việc cùng khách hàng như một đội ngũ sản phẩm thống nhất từ khâu khảo sát đến vận hành.",
        },
      ],
      philosophyEyebrow: "TRIẾT LÝ LÀM VIỆC",
      philosophyTitle: "Tư duy kỹ thuật & Phương pháp vận hành",
      philosophyItems: [
        {
          label: "Cấu trúc hướng dữ liệu",
          detail:
            "Tách biệt dữ liệu nghiệp vụ khỏi giao diện giúp sản phẩm mở rộng tính năng và đa ngôn ngữ nhanh chóng.",
        },
        {
          label: "Hiệu năng là tiêu chuẩn mặc định",
          detail:
            "Tốc độ tải trang, hiển thị mượt trên di động và khả năng tiếp cận được đảm bảo ngay từ đầu.",
        },
        {
          label: "Bàn giao theo từng chặng rõ ràng",
          detail:
            "Triển khai theo từng cột mốc kiểm chứng được, giúp đối tác nắm rõ tiến độ thực tế.",
        },
      ],
    },
    contactPage: {
      eyebrow: "LIÊN HỆ KISON SOFTWARE",
      title: "Bạn có ý tưởng? Hãy cùng xây dựng.",
      description:
        "Chia sẻ nhu cầu dự án hoặc cơ hội hợp tác qua biểu mẫu bên cạnh — thông tin sẽ được chuyển trực tiếp tới kênh tiếp nhận của KISON SOFTWARE.",
      directChannels: "KÊNH LIÊN HỆ TRỰC TIẾP",
      emailLabel: "Email",
      phoneLabel: "Điện thoại",
      addressLabel: "Địa chỉ",
      socialLabel: "Mạng xã hội",
      form: {
        name: "Họ và tên",
        namePlaceholder: "Nhập họ tên của bạn",
        email: "Email",
        emailPlaceholder: "you@company.com",
        company: "Công ty / Tổ chức",
        optional: "(Không bắt buộc)",
        companyPlaceholder: "Tên công ty hoặc dự án",
        projectType: "Loại dự án",
        message: "Nội dung trao đổi",
        messagePlaceholder:
          "Mô tả ngắn gọn mục tiêu dự án, thời gian dự kiến hoặc yêu cầu kỹ thuật...",
        submit: "Gửi yêu cầu",
        submitting: "Đang gửi...",
        successTitle: "Đã gửi yêu cầu thành công",
        sendAnother: "Gửi tin nhắn khác",
        errName: "Vui lòng nhập họ tên (ít nhất 2 ký tự).",
        errEmail: "Vui lòng nhập địa chỉ email hợp lệ.",
        errMessage: "Vui lòng mô tả dự án ít nhất 10 ký tự.",
        errNetwork: "Lỗi kết nối mạng. Vui lòng thử lại hoặc gửi email trực tiếp.",
      },
    },
    notFound: {
      eyebrow: "LỖI 404",
      title: "Không tìm thấy trang",
      description:
        "Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển. Quay lại trang chủ KISON SOFTWARE hoặc xem danh sách dự án.",
      backHome: "Về trang chủ",
      exploreProjects: "Xem dự án",
    },
  },
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      services: "Services",
      about: "About",
      contact: "Contact",
      letsTalk: "Let's Talk",
    },
    hero: {
      eyebrow: "KISON SOFTWARE — DIGITAL PRODUCT STUDIO",
      headlineLine1: "BUILDING DIGITAL PRODUCTS.",
      headlineLine2: "SHAPING WHAT'S NEXT.",
      description:
        "We design and develop software, digital platforms, and technology solutions that turn ambitious ideas into meaningful products.",
      primaryCta: "Explore Our Projects",
      secondaryCta: "About KISON",
      cardProductLabel: "01 / Product",
      cardProductTitle: "Web & Mobile Platforms",
      cardAiLabel: "02 / Intelligence",
      cardAiTitle: "AI & Automation Pipelines",
    },
    intro: {
      eyebrow: "WHO WE ARE",
      heading: "Technology with Purpose. Innovation with Impact.",
      body: "At KISON SOFTWARE, engineering is never an end in itself. We partner with founders, businesses, and creators to build software products that are useful, scalable, and dependable—combining disciplined architecture with intentional design.",
      pillars: [
        {
          code: "01",
          title: "Product-First Engineering",
          description:
            "Every technical decision is anchored in real user workflows, maintainability, and long-term product evolution.",
        },
        {
          code: "02",
          title: "Clarity in Design",
          description:
            "We favor structured typography, purposeful whitespace, and intuitive interfaces over visual noise.",
        },
        {
          code: "03",
          title: "Built to Scale",
          description:
            "From early-stage MVPs to high-throughput AI and real-time platforms, our systems are structured to grow cleanly.",
        },
      ],
    },
    featured: {
      eyebrow: "FEATURED WORK",
      title: "Selected Software & Digital Platforms",
      description:
        "A curated look at products, platforms, and automation systems engineered by KISON SOFTWARE.",
      viewAll: (count) => `View All ${count} Projects`,
      viewProject: "View Project",
    },
    capabilities: {
      eyebrow: "CAPABILITIES",
      title: "Full-Cycle Software Engineering & Design",
      description:
        "Six core disciplines designed to take digital products from initial strategy to resilient production.",
      exploreServices: "Explore Services",
      serviceDetails: "Service Details",
    },
    approach: {
      eyebrow: "OUR APPROACH",
      title: "A Disciplined Process from Concept to Production",
      description:
        "We follow a transparent, five-stage engineering workflow that reduces ambiguity and keeps product quality high at every milestone.",
      steps: [
        {
          number: "01",
          title: "Discover",
          description:
            "Understand business objectives, user workflows, technical constraints, and product opportunities.",
        },
        {
          number: "02",
          title: "Strategize",
          description:
            "Define system architecture, data models, technology stack, and a clear delivery roadmap.",
        },
        {
          number: "03",
          title: "Design",
          description:
            "Establish information hierarchy, design tokens, and responsive interfaces built for usability.",
        },
        {
          number: "04",
          title: "Develop",
          description:
            "Write clean, modular, type-safe code with thorough testing and performance optimization.",
        },
        {
          number: "05",
          title: "Launch & Improve",
          description:
            "Deploy reliably, monitor real-world usage, and iterate based on product feedback.",
        },
      ],
    },
    techStack: {
      eyebrow: "TECHNOLOGY STACK",
      title: "Proven Technologies We Build With",
      description:
        "We select modern, well-supported technologies matched to each product's performance, reliability, and maintainability requirements.",
    },
    cta: {
      eyebrow: "START A PROJECT",
      headlineLine1: "HAVE AN IDEA?",
      headlineLine2: "LET'S BUILD IT TOGETHER.",
      description:
        "Whether you are launching a new digital product, automating a workflow, or modernizing an existing platform, we are ready to collaborate.",
      buttonText: "Start a Conversation",
    },
    footer: {
      description:
        "KISON SOFTWARE designs and develops software, digital platforms, and intelligent automation solutions that turn ambitious ideas into reliable, meaningful products.",
      navigationTitle: "Navigation",
      servicesTitle: "Services",
      contactTitle: "Contact",
      rights: "All rights reserved.",
      tagline: "ENGINEERED WITH PRECISION — HANOI, VIETNAM",
    },
    projectsPage: {
      eyebrow: "PROJECT PORTFOLIO",
      title: "Products & Platforms Built for Real-World Impact",
      description:
        "Browse our work across web applications, mobile apps, e-commerce, gaming ecosystems, AI video platforms, and internal productivity tools.",
      featuredBadge: "Featured Case Study",
      readCaseStudy: "Read Case Study",
      allLabel: (count) => `All (${count})`,
      searchPlaceholder: "Search projects or technologies...",
      emptyTitle: "No matching projects found",
      emptyDesc:
        "Try clearing your search query or selecting another project category to view more of KISON SOFTWARE's work.",
      resetFilters: "Reset Filters",
      viewDetails: "View Details",
    },
    projectDetail: {
      backToProjects: "Back to All Projects",
      visitLive: "Visit Live Product",
      overviewLabel: "01 / PROJECT OVERVIEW",
      clientLabel: "Client",
      challengeLabel: "02 / THE CHALLENGE",
      challengeTitle: "Problem & Constraints",
      solutionLabel: "03 / OUR SOLUTION",
      solutionTitle: "Engineering Approach",
      featuresLabel: "04 / KEY FEATURES",
      featuresTitle: "Core Product Capabilities",
      stackLabel: "05 / TECHNOLOGY STACK",
      stackTitle: "Architecture & Tools",
      galleryLabel: "06 / INTERFACE GALLERY",
      galleryTitle: "System Views & Product Modules",
      processLabel: "07 / DEVELOPMENT PROCESS",
      processTitle: "How We Built It",
      stepPrefix: "STEP",
      outcomeLabel: "08 / PROJECT OUTCOME",
      outcomeTitle: "Delivery Summary",
      relatedTitle: "Related Projects",
      viewAll: "View All Projects",
      viewCaseStudy: "View Case Study",
    },
    servicesPage: {
      eyebrow: "OUR SERVICES",
      title: "Engineering Capabilities Built Around Real Business Needs",
      description:
        "From custom web platforms and mobile applications to AI automation pipelines, KISON SOFTWARE delivers full-lifecycle software engineering.",
      servicePrefix: "SERVICE",
      problemsTitle: "Problems Addressed",
      capabilitiesTitle: "Technical Capabilities",
      processTitle: "Delivery Process",
      relatedLabel: "Related:",
    },
    aboutPage: {
      eyebrow: "ABOUT KISON SOFTWARE",
      headline: "Engineering Meaningful Software with Precision and Purpose.",
      intro:
        "KISON SOFTWARE (KS) is a technology and software development company focused on building practical digital products, custom platforms, and intelligent automation tools.",
      storyLabel: "01 / OUR BRAND STORY",
      storyParagraphs: [
        "KISON SOFTWARE was formed around a straightforward conviction: software should solve real problems cleanly, without unnecessary complexity.",
        "Across web platforms, mobile applications, gaming ecosystems, and AI-powered creative tools, our work bridges solid engineering fundamentals with thoughtful user experience.",
        "Rather than relying on generic templates, we approach each product as a distinct system—tailoring the architecture, interface, and delivery workflow to the people who will actually use it.",
      ],
      visionTitle: "Vision",
      visionText:
        "To become a trusted technology partner recognized for crafting reliable, high-impact digital products that empower modern businesses and creators.",
      missionTitle: "Mission",
      missionText:
        "To turn ambitious ideas into well-engineered software—combining clean architecture, human-centered design, and practical automation.",
      valuesEyebrow: "CORE VALUES",
      valuesTitle: "Principles That Guide Every Build",
      values: [
        {
          number: "01",
          title: "Clarity Over Complexity",
          description:
            "We strip away unnecessary noise in both codebases and interfaces so products remain intuitive and maintainable.",
        },
        {
          number: "02",
          title: "Engineering Integrity",
          description:
            "We build with type safety, clean abstractions, and honest technical trade-offs—never shortcuts that compromise stability.",
        },
        {
          number: "03",
          title: "Purposeful Innovation",
          description:
            "We adopt AI, real-time systems, and modern frameworks where they create tangible value for users.",
        },
        {
          number: "04",
          title: "Collaborative Partnership",
          description:
            "We work closely with clients and partners as an aligned product team from discovery through launch.",
        },
      ],
      philosophyEyebrow: "PHILOSOPHY",
      philosophyTitle: "Working Philosophy & Technical Mindset",
      philosophyItems: [
        {
          label: "Data-Driven Structure",
          detail:
            "We separate business data, domain logic, and presentation layers so products can evolve rapidly without costly rewrites.",
        },
        {
          label: "Performance by Default",
          detail:
            "Fast load times, responsive layouts, and accessible interactions are treated as baseline requirements, not afterthoughts.",
        },
        {
          label: "Iterative Delivery",
          detail:
            "We ship in clear, verifiable milestones—ensuring stakeholders see tangible progress at every stage.",
        },
      ],
    },
    contactPage: {
      eyebrow: "CONTACT KISON SOFTWARE",
      title: "Have an Idea? Let's Build It Together.",
      description:
        "Share your project scope or partnership inquiry below, or reach our team directly via email and phone.",
      directChannels: "DIRECT CHANNELS",
      emailLabel: "Email",
      phoneLabel: "Phone",
      addressLabel: "Office Address",
      socialLabel: "Social Channels",
      form: {
        name: "Name",
        namePlaceholder: "Your full name",
        email: "Email",
        emailPlaceholder: "you@company.com",
        company: "Company",
        optional: "(Optional)",
        companyPlaceholder: "Company or organization",
        projectType: "Project Type",
        message: "Message",
        messagePlaceholder:
          "Tell us about your project goals, timeline, or technical requirements...",
        submit: "Send Message",
        submitting: "Sending Inquiry...",
        successTitle: "Inquiry Sent",
        sendAnother: "Send Another Message",
        errName: "Please enter your name (at least 2 characters).",
        errEmail: "Please provide a valid email address.",
        errMessage: "Please describe your project in at least 10 characters.",
        errNetwork: "Network error occurred. Please try again or email us directly.",
      },
    },
    notFound: {
      eyebrow: "ERROR 404",
      title: "Page Not Found",
      description:
        "The page you are looking for may have been moved or does not exist. Return to the KISON SOFTWARE homepage or browse our project portfolio.",
      backHome: "Back to Home",
      exploreProjects: "Explore Projects",
    },
  },
};

export const projectViTranslations: Record<
  string,
  {
    shortSummary: string;
    overview: string;
    challenge: string;
    solution: string;
    keyFeatures: string[];
    outcomeSummary: string;
  }
> = {
  polycards: {
    shortSummary:
      "Nền tảng thương mại điện tử và thẻ học ngoại ngữ tương tác dành cho trẻ từ 3–8 tuổi.",
    overview:
      "Polycards kết hợp bộ thẻ học trực quan với trải nghiệm mua sắm trực tuyến mạch lạc, giúp phụ huynh dễ dàng lựa chọn lộ trình học ngoại ngữ sớm cho trẻ.",
    challenge:
      "Sản phẩm giáo dục mầm non cần phân nhóm độ tuổi rõ ràng, truyền tải phương pháp học trực quan và quy trình đặt hàng mượt trên thiết bị di động.",
    solution:
      "KISON SOFTWARE xây dựng storefront tốc độ cao, tối ưu chuyển đổi với cấu trúc danh mục theo độ tuổi và giỏ hàng tối giản.",
    keyFeatures: [
      "Danh mục sản phẩm phân chia theo độ tuổi 3 đến 8 tuổi",
      "Trang chi tiết giới thiệu rõ phương pháp học ngoại ngữ",
      "Giỏ hàng và thanh toán tối ưu trải nghiệm di động",
      "Kiến trúc quản lý nội dung và đơn hàng linh hoạt",
    ],
    outcomeSummary:
      "Triển khai website thương mại điện tử tại polycards.vn với cấu trúc sản phẩm rõ ràng và trải nghiệm mua sắm mượt mà.",
  },
  "leorank-gg": {
    shortSummary:
      "Nền tảng dịch vụ cày thuê đa tựa game với hệ thống cấu hình bậc rank và theo dõi tiến độ trực tiếp.",
    overview:
      "LEORANK GG kết nối người chơi với đội ngũ thực hiện dịch vụ đa game thông qua bảng giá minh bạch và quy trình quản lý đơn hàng tập trung.",
    challenge:
      "Hỗ trợ nhiều tựa game đòi hỏi bộ tính giá bậc rank linh hoạt, cập nhật trạng thái đơn theo thời gian thực và giao diện tạo độ tin cậy cao.",
    solution:
      "Chúng tôi thiết kế engine cấu hình dịch vụ đa game với bộ chọn rank tương tác, tính giá tự động và bảng điều khiển theo dõi đơn hàng.",
    keyFeatures: [
      "Danh mục đa tựa game với bộ chọn bậc rank tùy biến",
      "Tính giá tự động theo khoảng cách rank và tùy chọn kèm theo",
      "Bảng theo dõi tiến độ đơn hàng cho khách hàng và vận hành",
      "Giao diện tương phản cao, tối ưu tốc độ thao tác",
    ],
    outcomeSummary:
      "Ra mắt nền tảng đa game tại leorankgg.vn, cho phép mở rộng tựa game mới nhanh chóng thông qua cấu hình dữ liệu.",
  },
  "eigu-platform": {
    shortSummary:
      "Nền tảng tạo video bằng AI giúp nhà sáng tạo và đội ngũ sản xuất video tự động từ kịch bản và prompt.",
    overview:
      "EIGU Platform tối ưu hóa quy trình sản xuất video bằng cách kết hợp tạo kịch bản AI, tổng hợp giọng đọc, ghép cảnh và render tự động trên một giao diện web.",
    challenge:
      "Tạo video AI gồm các tác vụ bất đồng bộ kéo dài, cần hàng đợi xử lý ổn định và phản hồi tiến độ rõ ràng cho người dùng.",
    solution:
      "KISON SOFTWARE xây dựng kiến trúc hàng đợi xử lý nền kết hợp studio web gọn gàng để quản lý prompt, phân cảnh và tệp xuất.",
    keyFeatures: [
      "Quy trình từ prompt đến video với xem trước từng phân cảnh",
      "Hàng đợi render bất đồng bộ cập nhật trạng thái trực tiếp",
      "Pipeline xử lý đa phương tiện tích hợp mô hình AI tạo sinh",
      "Thư viện lưu trữ và quản lý video đầu ra",
    ],
    outcomeSummary:
      "Vận hành nền tảng tạo video AI hoàn chỉnh tại eigu.site, hỗ trợ tự động hóa quy trình sản xuất nội dung video.",
  },
  "zt-group": {
    shortSummary:
      "Công cụ phân tích và tìm kiếm ngách HOT đang lên xu hướng trên các nền tảng mạng xã hội.",
    overview:
      "ZT Group giúp đội ngũ sáng tạo nội dung và marketing phát hiện sớm các ngách tiềm năng thông qua tổng hợp và xếp hạng tín hiệu xu hướng đa nền tảng.",
    challenge:
      "Dữ liệu xu hướng mạng xã hội thay đổi liên tục và nhiễu, đòi hỏi bộ lọc chính xác và giao diện phân tích tốc độ cao.",
    solution:
      "Chúng tôi phát triển dashboard SaaS tập trung, sắp xếp tín hiệu đa nền tảng thành bảng dữ liệu dễ tìm kiếm và theo dõi.",
    keyFeatures: [
      "Khám phá và phân loại ngách thịnh hành đa nền tảng",
      "Chỉ số độ nóng xu hướng và lọc theo từ khóa",
      "Danh sách theo dõi ngách phục vụ lập kế hoạch nội dung",
      "Giao diện phân tích dữ liệu mật độ cao, thao tác nhanh",
    ],
    outcomeSummary:
      "Cung cấp không gian nghiên cứu ngách tập trung tại zt-group.site, rút ngắn thời gian tìm kiếm xu hướng thủ công.",
  },
  hatc: {
    shortSummary:
      "Website doanh nghiệp và hồ sơ năng lực xây dựng thiết kế riêng cho Công ty Xây dựng Hoàng Anh.",
    overview:
      "HATC mang đến diện mạo số chuyên nghiệp, giúp Công ty Xây dựng Hoàng Anh giới thiệu năng lực thi công dân dụng, công nghiệp và dự án tiêu biểu tới đối tác.",
    challenge:
      "Doanh nghiệp xây dựng cần giao diện chuẩn mực, trình bày rõ năng lực kỹ thuật, công trình đã thực hiện và kênh liên hệ đối tác.",
    solution:
      "KISON SOFTWARE thiết kế và phát triển website doanh nghiệp chuẩn SEO, bố cục lưới kiến trúc rõ ràng và hiển thị tốt trên mọi thiết bị.",
    keyFeatures: [
      "Giới thiệu hồ sơ doanh nghiệp và năng lực thi công",
      "Danh mục dự án xây dựng trình bày khoa học",
      "Tương thích mượt mà trên máy tính và điện thoại",
      "Tích hợp kênh tiếp nhận yêu cầu hợp tác trực tiếp",
    ],
    outcomeSummary:
      "Bàn giao website doanh nghiệp hiện đại cho Công ty Xây dựng Hoàng Anh tại hatc.com.vn.",
  },
  "ggd-role-tracker": {
    shortSummary:
      "Công cụ ghi nhớ Role và suy luận theo thời gian thực dành cho người chơi Goose Goose Duck.",
    overview:
      "GGD Role Tracker là tiện ích gọn nhẹ giúp người chơi ghi chú vai trò nghi vấn, phe phái và diễn biến từng vòng đấu trong Goose Goose Duck.",
    challenge:
      "Trong nhịp độ trận đấu nhanh, người chơi cần cập nhật trạng thái chỉ với 1–2 lần bấm mà không làm gián đoạn trải nghiệm chơi game.",
    solution:
      "Chúng tôi xây dựng bảng theo dõi tối giản, phân màu theo phe và hỗ trợ đặt lại nhanh cho các ván đấu liên tiếp.",
    keyFeatures: [
      "Gán vai trò và phe phái cho từng người chơi chỉ với một chạm",
      "Ghi chú nhanh theo vòng và đánh dấu trạng thái loại",
      "Đặt lại bàn đấu tức thì cho lobby mới",
      "Tông tối dịu mắt, tương phản rõ ràng",
    ],
    outcomeSummary:
      "Cung cấp công cụ hỗ trợ ghi nhớ vai trò nhanh, gọn cho cộng đồng người chơi Goose Goose Duck.",
  },
  "ai-campaign-clipper": {
    shortSummary:
      "Công cụ tạo video AI tự động bám sát từng chiến dịch Affiliate Marketing.",
    overview:
      "AI Campaign Clipper giúp đội ngũ Affiliate tăng tốc thử nghiệm nội dung bằng cách tự động tạo nhiều biến thể video ngắn từ thông tin sản phẩm và hook chiến dịch.",
    challenge:
      "Các chiến dịch Affiliate cần sản xuất số lượng lớn video thử nghiệm nhiều góc tiếp cận mà không tốn quá nhiều giờ dựng thủ công.",
    solution:
      "KISON SOFTWARE xây dựng pipeline tự động kết hợp AI viết hook, tạo phụ đề động và render video hàng loạt bằng FFmpeg.",
    keyFeatures: [
      "Nhập thông tin chiến dịch và sinh biến thể hook tự động",
      "Định dạng video dọc chuẩn cho các kênh ngắn",
      "Phụ đề động và lớp hiển thị thông tin sản phẩm",
      "Xuất hàng loạt phục vụ A/B testing nội dung",
    ],
    outcomeSummary:
      "Chuẩn hóa quy trình sản xuất video Affiliate từ chỉnh sửa thủ công sang pipeline tự động hóa lặp lại.",
  },
  meyu: {
    shortSummary:
      "Ứng dụng hẹn hò di động kết nối dựa trên cảm xúc, tâm trạng và sự đồng điệu chân thực.",
    overview:
      "Meyu tái định nghĩa trải nghiệm hẹn hò trên di động bằng cách đặt trạng thái cảm xúc hằng ngày và câu chuyện cá nhân lên trước thao tác quẹt thẻ bề nổi.",
    challenge:
      "Ứng dụng kết nối cảm xúc đòi hỏi tương tác mượt mà, nhắn tin thời gian thực ổn định và cơ chế bảo vệ quyền riêng tư tinh tế.",
    solution:
      "Chúng tôi xây dựng kiến trúc ứng dụng di động đa nền tảng với cơ chế gợi ý theo tâm trạng và hệ thống chat real-time.",
    keyFeatures: [
      "Kết nối và gợi ý dựa trên trạng thái cảm xúc",
      "Nhắn tin thời gian thực kèm gợi ý mở lời tinh tế",
      "Hồ sơ cá nhân kể chuyện sâu sắc hơn ảnh tĩnh",
      "Chuyển cảnh mượt mà và thông báo đẩy tức thì",
    ],
    outcomeSummary:
      "Thiết kế và phát triển hoàn chỉnh ứng dụng hẹn hò hướng cảm xúc trên nền tảng di động.",
  },
  "social-batch-video-downloader": {
    shortSummary:
      "Phần mềm tải video hàng loạt tốc độ cao hỗ trợ đa nền tảng mạng xã hội và lưu trữ có tổ chức.",
    overview:
      "Phục vụ đội ngũ nghiên cứu nội dung và sáng tạo, công cụ tự động hóa việc tải hàng loạt video tham khảo từ nhiều mạng xã hội kèm đặt tên chuẩn hóa.",
    challenge:
      "Lưu video thủ công từng liên kết tốn nhiều thời gian, dễ lỗi và khó quản lý tệp khi số lượng lớn.",
    solution:
      "Chúng tôi xây dựng bộ xử lý hàng đợi đồng thời giúp kiểm tra URL, chọn luồng chất lượng tối ưu và sắp xếp thư mục tự động.",
    keyFeatures: [
      "Xử lý hàng loạt URL trên các nền tảng mạng xã hội phổ biến",
      "Cơ chế tải đa luồng kèm tự động thử lại khi lỗi mạng",
      "Tự động đặt tên tệp và phân loại thư mục",
      "Theo dõi tiến độ tải và báo lỗi rõ ràng",
    ],
    outcomeSummary:
      "Loại bỏ thao tác tải thủ công lặp lại trong quy trình nghiên cứu và lưu trữ tư liệu video.",
  },
  "tiktok-live-interactive-games": {
    shortSummary:
      "Phần mềm cung cấp các tựa game livestream trên TikTok tương tác nhận quà thời gian thực.",
    overview:
      "Hệ thống kết nối trực tiếp sự kiện quà tặng, lượt thích và bình luận trên TikTok Live vào cơ chế gameplay hiển thị ngay trên màn hình phát sóng.",
    challenge:
      "Tương tác livestream yêu cầu độ trễ cực thấp để mỗi món quà người xem gửi đều kích hoạt hiệu ứng trong game ngay lập tức.",
    solution:
      "KISON SOFTWARE phát triển cầu nối sự kiện WebSocket thời gian thực kết hợp các mini-game overlay mượt mà cho OBS.",
    keyFeatures: [
      "Tiếp nhận sự kiện quà tặng và bình luận TikTok Live tức thì",
      "Nhiều chế độ mini-game tăng giữ chân người xem",
      "Render overlay độ trễ thấp tương thích OBS Studio",
      "Tùy biến ánh xạ quà tặng sang hành động trong game",
    ],
    outcomeSummary:
      "Giúp nhà sáng tạo nội dung vận hành các phiên livestream game tương tác nhận quà trực tiếp ổn định.",
  },
};

export const serviceViTranslations: Record<
  string,
  {
    title: string;
    shortDescription: string;
    introduction: string;
    businessProblems: string[];
    technicalCapabilities: string[];
    process: string[];
  }
> = {
  "web-development": {
    title: "Phát triển Website & Web App",
    shortDescription:
      "Website doanh nghiệp, ứng dụng web và nền tảng thương mại điện tử hiệu năng cao trên kiến trúc hiện đại.",
    introduction:
      "Chúng tôi xây dựng nền tảng web tốc độ nhanh, chuẩn SEO và dễ mở rộng bằng Next.js, TypeScript — thể hiện thương hiệu doanh nghiệp một cách chuyên nghiệp.",
    businessProblems: [
      "Website cũ tải chậm, thiếu tối ưu chuyển đổi và khó lên hạng tìm kiếm.",
      "Mã nguồn phân mảnh gây tốn kém chi phí bảo trì và nâng cấp.",
      "Trải nghiệm hiển thị thiếu đồng nhất trên thiết bị di động.",
    ],
    technicalCapabilities: [
      "Next.js App Router, React & TypeScript",
      "Tối ưu SSR/SSG và chỉ số Core Web Vitals",
      "Hệ thống thương mại điện tử, giỏ hàng và quản lý đơn hàng",
      "Kiến trúc dữ liệu tách biệt, dễ dàng mở rộng đa ngôn ngữ",
    ],
    process: [
      "Phân tích kiến trúc thông tin & phạm vi kỹ thuật",
      "Thiết kế hệ thống UI & giao diện responsive",
      "Lập trình Frontend & API dạng module",
      "Kiểm tra SEO, hiệu năng & triển khai production",
    ],
  },
  "mobile-application-development": {
    title: "Phát triển Ứng dụng Di động",
    shortDescription:
      "Ứng dụng di động đa nền tảng mượt mà, ổn định và tối ưu trải nghiệm sử dụng hằng ngày.",
    introduction:
      "Từ ứng dụng kết nối người dùng đến công cụ vận hành di động, chúng tôi chú trọng chuyển động mượt, đồng bộ thời gian thực và độ ổn định cao.",
    businessProblems: [
      "Chi phí lớn khi phải duy trì hai đội ngũ iOS và Android riêng biệt giai đoạn đầu.",
      "Giao diện giật lag khiến người dùng rời bỏ ứng dụng.",
      "Yêu cầu nhắn tin và thông báo thời gian thực phức tạp.",
    ],
    technicalCapabilities: [
      "Phát triển đa nền tảng với React Native & TypeScript",
      "Kết nối WebSocket thời gian thực & Push Notifications",
      "Tương tác cử chỉ mượt mà và micro-interactions tinh tế",
      "Xác thực bảo mật & tích hợp API REST/GraphQL",
    ],
    process: [
      "Hoạch định luồng thao tác & công thái học di động",
      "Prototype tương tác & Design Tokens",
      "Phát triển ứng dụng đa nền tảng & Backend",
      "Kiểm thử thiết bị thực tế & chuẩn bị phát hành",
    ],
  },
  "custom-software-development": {
    title: "Phát triển Phần mềm Theo yêu cầu",
    shortDescription:
      "Nền tảng SaaS, công cụ nội bộ và hệ thống phần mềm thời gian thực may đo theo đúng nghiệp vụ.",
    introduction:
      "Khi phần mềm đóng gói không đáp ứng được bài toán đặc thù, KISON SOFTWARE thiết kế hệ thống riêng — từ nền tảng dịch vụ game đến phần mềm livestream real-time.",
    businessProblems: [
      "Quy trình thủ công lặp lại làm chậm năng suất đội ngũ vận hành.",
      "Công cụ bên thứ ba cứng nhắc, không khớp với logic kinh doanh riêng.",
      "Nhu cầu xử lý sự kiện thời gian thực hoặc công cụ xử lý hàng loạt.",
    ],
    technicalCapabilities: [
      "Kiến trúc SaaS Full-stack & phân quyền đa vai trò",
      "Xử lý sự kiện thời gian thực, WebSockets & Queue Workers",
      "Công cụ tự động hóa nội bộ & xử lý dữ liệu hàng loạt",
      "Thiết kế cơ sở dữ liệu & API chuẩn mực",
    ],
    process: [
      "Khảo sát nghiệp vụ & kiến trúc hệ thống",
      "Thiết kế mô hình dữ liệu & lõi xử lý",
      "Tích hợp giao diện & xử lý ngoại lệ",
      "Triển khai, giám sát & tối ưu liên tục",
    ],
  },
  "ai-automation-solutions": {
    title: "Giải pháp AI & Tự động hóa",
    shortDescription:
      "Ứng dụng AI tạo sinh và pipeline tự động hóa biến hàng giờ xử lý thủ công thành vài phút.",
    introduction:
      "Chúng tôi tích hợp AI tạo sinh, render video tự động và thu thập dữ liệu thông minh vào phần mềm thực tế — tập trung vào hiệu quả sử dụng thật.",
    businessProblems: [
      "Tốn nhiều nhân lực sản xuất video, nội dung quảng bá và biến thể sáng tạo.",
      "Các công cụ rời rạc đòi hỏi thao tác sao chép thủ công liên tục.",
      "Khó quản lý các tác vụ AI chạy lâu một cách ổn định trên web.",
    ],
    technicalCapabilities: [
      "Pipeline tạo video & media AI (FFmpeg + Mô hình tạo sinh)",
      "Hàng đợi tác vụ bất đồng bộ & điều phối worker nền",
      "Tổng hợp tín hiệu xu hướng & dữ liệu tự động",
      "Tự động hóa quy trình kết hợp LLM",
    ],
    process: [
      "Đánh giá bài toán & tính khả thi tự động hóa",
      "Thiết kế pipeline & tích hợp mô hình AI",
      "Xây dựng giao diện Studio & theo dõi job",
      "Tối ưu thông lượng & vận hành thực tế",
    ],
  },
  "ui-ux-design": {
    title: "Thiết kế Giao diện UI/UX",
    shortDescription:
      "Hệ thống thiết kế phong cách Swiss editorial, giao diện sản phẩm rõ ràng và đồng bộ nhận diện.",
    introduction:
      "Phần mềm tốt phải dễ hiểu ngay từ cái nhìn đầu tiên. Chúng tôi thiết kế giao diện tương phản cao, phân cấp chữ rõ ràng và dễ dàng chuyển thành mã nguồn.",
    businessProblems: [
      "Giao diện rối rắm khiến người dùng khó thao tác và tăng chi phí hỗ trợ.",
      "Thiếu nhất quán hình ảnh giữa website, ứng dụng và tài liệu thương hiệu.",
      "Bản thiết kế đẹp trên ảnh nhưng khó triển khai chuẩn xác khi lập trình.",
    ],
    technicalCapabilities: [
      "Design System, Design Tokens & thư viện component",
      "Kiến trúc thông tin & bản đồ hành trình người dùng",
      "Prototype tương tác độ chi tiết cao",
      "Đảm bảo độ tương phản, lưới responsive & thông số chuyển động",
    ],
    process: [
      "Đánh giá UX & định vị trực quan",
      "Wireframe & phân cấp nội dung",
      "Thiết kế hệ thống giao diện & component",
      "Bàn giao & kiểm soát chất lượng hiển thị khi code",
    ],
  },
  "digital-transformation": {
    title: "Chuyển đổi Số Doanh nghiệp",
    shortDescription:
      "Hiện đại hóa quy trình thủ công và vận hành phân mảnh thành hệ sinh thái số đồng bộ.",
    introduction:
      "Chúng tôi đồng hành cùng doanh nghiệp chuyển dịch từ quản lý rời rạc sang nền tảng web thống nhất và quy trình tự động hóa bền vững.",
    businessProblems: [
      "Điểm nghẽn vận hành do theo dõi thủ công qua nhiều file rời rạc.",
      "Thiếu góc nhìn tập trung về đơn hàng, khách hàng và tiến độ.",
      "Cần nền tảng kỹ thuật bài bản để sẵn sàng mở rộng quy mô.",
    ],
    technicalCapabilities: [
      "Số hóa quy trình nghiệp vụ & cổng thông tin nội bộ",
      "Tích hợp API kết nối bán hàng, phân tích & vận hành",
      "Thiết lập hạ tầng cloud & quy trình triển khai tự động",
      "Tư vấn kiến trúc mở rộng sản phẩm dài hạn",
    ],
    process: [
      "Khảo sát vận hành & xác định điểm nghẽn",
      "Lộ trình chuyển đổi số theo từng giai đoạn",
      "Xây dựng nền tảng & tích hợp hệ thống",
      "Hướng dẫn sử dụng & cải tiến liên tục",
    ],
  },
};
