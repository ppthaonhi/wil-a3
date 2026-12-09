const englishGuides = {
  renew: {
    title: 'Renew your work permit, visa and TRC',
    intro: 'Start preparing before your documents expire and check the requirements in your Global Mobility email.',
    reminders: [
      ['calendar', 'Start preparing well before your documents expire.'],
      ['mail', 'Global Mobility will send your renewal instructions by email.'],
      ['pass', 'Discuss any travel plans with Global Mobility before starting your renewal.'],
      ['flight', 'Pause all travel while your visa or temporary residence card (TRC) application is being processed.']
    ],
    steps: [
      [
        'Prepare',
        'Compare the expiry dates on your passport, work permit and visa or TRC. A new TRC must expire at least 30 days before your passport. If you have renewed your passport or plan to travel soon, tell Global Mobility before handing it over.',
        'For a TRC, aim to take your photos about a week before the handover date in your email to allow time for reprints. Prepare two recent 2 × 3 cm photos. Attach one to form NA8 and leave one loose. Confirm any health check or dependant paperwork with Global Mobility.'
      ],
      ['Coordinate your renewal', 'Global Mobility usually coordinates the work permit first. For an employer-sponsored TRC, the organisation provides form NA6. You complete NA8 and prepare your original passport and proof of eligibility, such as a work permit or exemption certificate. Ask what proof of relationship each dependant needs.'],
      ['Process the applications', 'Give Global Mobility your original passport when requested and keep the appointment or tracking details. Immigration lists five working days from receipt of a complete TRC application. Allow extra time for RMIT handover, corrections and collection when planning travel.'],
      ['Stay informed', 'Check your email, respond promptly to any requests for more information, and follow Global Mobility’s travel guidance during processing. Once approved, collect your passport and visa or TRC and check your name, passport number and expiry date.']
    ],
    timing: 'Once the authority receives a complete application, the work permit renewal decision is due within five working days under Article 29 of Decree 393/2026/ND-CP. The linked TRC and visa procedures also list five working days. Allow extra time for preparation, handover and any additional paperwork.',
    linkLabels: ['Decree on foreign workers', 'Temporary residence card procedure', 'Visa procedure']
  },
  exit: {
    title: 'Exit visa and repatriation flight',
    intro: 'Global Mobility helps with exit visas and arranges repatriation flights for eligible staff.',
    reminders: [
      ['calendar', 'Agree on your last working day and departure timeline with Global Mobility.'],
      ['flight', 'If you are eligible, Global Mobility books your flight through RMIT’s designated travel provider.'],
      ['pass', 'Hand over your passport and pause domestic and international travel while your exit visa is being processed.'],
      ['exit', 'Complete the required arrangements before leaving Vietnam.']
    ],
    steps: [
      [
        'Plan ahead',
        'Confirm your last working day and departure timeline with Global Mobility. If you resign, check with the team whether you meet the fixed-term contract and minimum 12 months of service requirements. The FAQ covers cases where RMIT Vietnam ends your contract.',
        'If you qualify for repatriation assistance, you’ll receive instructions by email. Send the requested passport, TRC, forms, temporary residence registration and documents for any accompanying dependants promptly.'
      ],
      ['Arrange repatriation travel', 'Global Mobility must book your flight through RMIT’s designated travel provider. For eligible employees and approved direct dependants, the team arranges one-way economy flights to your home country. If you hold multiple nationalities, RMIT uses the nationality on your RMIT-sponsored work permit application.'],
      ['Complete immigration arrangements', 'Global Mobility prepares and submits your exit visa application if required and confirms your travel dates once approved. You’ll hand over your passport for processing. Pause travel during processing. If your flight changes, ask the team to check that your stay is still authorised through the new departure date before rebooking.'],
      ['Depart Vietnam', 'Leave once the required arrangements are complete. Collect your passport and check that you and any accompanying dependants have your documents. Under RMIT’s repatriation guidance, your flight must leave before your exit visa expires, where applicable, and no later than 15 days after your last day of employment.']
    ],
    timing: 'Ask Global Mobility for the processing estimate for your exit visa before confirming your departure date.',
    linkLabels: []
  }
};

const homeJourneys = {
  vi: {
    renew: {
      title: 'Gia hạn giấy phép lao động, visa và TRC',
      steps: [
        ['Chuẩn bị giấy tờ', 'Kiểm tra hạn giấy tờ và danh mục trong email.'],
        ['Xác nhận hồ sơ', 'Global Mobility rà soát giấy tờ và báo nếu cần bổ sung.'],
        ['Nộp hồ sơ', 'Global Mobility phối hợp nộp hồ sơ gia hạn.'],
        ['Nhận kết quả', 'Theo dõi email và kiểm tra giấy tờ khi nhận lại.']
      ]
    },
    exit: {
      title: 'Xuất cảnh và hồi hương',
      steps: [
        ['Thống nhất lịch', 'Xác nhận ngày làm việc cuối và ngày dự kiến rời Việt Nam.'],
        ['Sắp xếp chuyến bay', 'Global Mobility đặt vé hồi hương nếu bạn đủ điều kiện.'],
        ['Xử lý visa xuất cảnh', 'Bàn giao hộ chiếu khi Global Mobility yêu cầu.'],
        ['Rời Việt Nam', 'Kiểm tra và nhận đủ giấy tờ trước khi khởi hành.']
      ]
    }
  },
  en: {
    renew: {
      title: 'Renew your work permit, visa and TRC',
      steps: [
        ['Prepare your documents', 'Check expiry dates and the document list in your email.'],
        ['Confirm requirements', 'Global Mobility reviews your documents and flags anything missing.'],
        ['Submit the application', 'Global Mobility coordinates your renewal submissions.'],
        ['Collect your documents', 'Check your email and verify your documents when you collect them.']
      ]
    },
    exit: {
      title: 'Exit visa and repatriation',
      steps: [
        ['Confirm your dates', 'Agree on your last working day and planned departure.'],
        ['Arrange your flight', 'Global Mobility books your repatriation flight if you’re eligible.'],
        ['Arrange your exit visa', 'Hand over your passport when Global Mobility asks.'],
        ['Leave Vietnam', 'Collect and check your documents before departure.']
      ]
    }
  }
};

const checklistSources = {
  workPermit: {
    url: 'https://chinhphu.vn/?classid=1&docid=220059&orggroupid=2&pageid=27160',
    vi: 'Nghị định 393/2026/NĐ-CP',
    en: 'Decree 393/2026/ND-CP'
  },
  trc: {
    url: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-chi-tiet-thu-tuc-nganh-doc.html?ma_thu_tuc=1.003460',
    vi: 'Hồ sơ thẻ tạm trú và mẫu NA8',
    en: 'TRC documents and form NA8'
  },
  trcValidity: {
    url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/62-vbhn-vpqh.pdf#page=26',
    vi: 'Điều 38 về thời hạn thẻ tạm trú',
    en: 'Article 38 on TRC validity'
  },
  visa: {
    url: 'https://dichvucong.bocongan.gov.vn/public/link-to/chi-tiet-thu-tuc?ma-thu-tuc=35697',
    vi: 'Thủ tục thị thực và mẫu NA5',
    en: 'Visa procedure and form NA5'
  },
  residence: {
    url: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-chi-tiet-thu-tuc-nganh-doc.html?ma_thu_tuc=1.001437',
    vi: 'Khai báo tạm trú trực tuyến',
    en: 'Online temporary residence declaration'
  },
  residencePaper: {
    url: 'https://dichvucong.bocongan.gov.vn/public/link-to/chi-tiet-thu-tuc?ma-thu-tuc=26244',
    vi: 'Khai báo tạm trú bằng mẫu NA17',
    en: 'Paper residence declaration, form NA17'
  },
  policeCheck: {
    url: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-chi-tiet-thu-tuc-nganh-doc.html?ma_thu_tuc=3.000333',
    vi: 'Thủ tục xin Phiếu lý lịch tư pháp',
    en: 'Vietnamese criminal record certificate procedure'
  },
  fvBooking: {
    url: 'https://www.fvhospital.com/en/make-an-appointment/', viUrl: 'https://www.fvhospital.com/dat-lich-kham/',
    vi: 'Đặt lịch khám tại FV', en: 'Book a health check at FV'
  },
  rafflesBooking: {
    url: 'https://rafflesmedical.vn/appointment/', viUrl: 'https://rafflesmedical.vn/vi/appointment/',
    vi: 'Đặt lịch khám tại Raffles Medical', en: 'Book a health check at Raffles Medical'
  },
  clinicDirectory: {
    url: '#gia-han-clinics', vi: 'Địa chỉ khám sức khỏe', en: 'Work permit health check locations'
  },
  clinicContact: {
    url: '?page=contact#lien-he',
    vi: 'Hỏi Global Mobility về danh sách phòng khám',
    en: 'Ask Global Mobility for the clinic list'
  },
  civilExtract: {
    url: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-chi-tiet-thu-tuc-nganh-doc.html?ma_thu_tuc=2.000635',
    vi: 'Xin bản sao trích lục hộ tịch',
    en: 'Request a copy of a civil status record'
  },
  passportPhoto: {
    url: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-chi-tiet-thu-tuc-nganh-doc.html?ma_thu_tuc=1.001456',
    vi: 'Cổng Dịch vụ công · Ảnh hộ chiếu phổ thông Việt Nam',
    en: 'Public Service Portal · Vietnamese passport photos'
  },
  photoTools: {
    url: '?page=dashboard#gia-han-photo-tools',
    vi: 'Mở công cụ chụp ảnh',
    en: 'Open the photo tool'
  },
  familyFaq: {
    url: '?page=faq#faq-4',
    vi: 'Hỏi đáp về người phụ thuộc',
    en: 'FAQ on eligible dependants'
  }
};

// Each link sits beside the action it supports. Government procedures and clinic information have separate labels.
const discoverySources = {
  permit: checklistSources.workPermit,
  trcValidity: checklistSources.trcValidity,
  stayRules: {
    url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/62-vbhn-vpqh.pdf#page=24',
    vi: 'Điều 33 · Khai báo tạm trú (PDF)', en: 'Article 33 · Reporting your stay (PDF)'
  },
  entryRules: {
    url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/62-vbhn-vpqh.pdf#page=18',
    vi: 'Điều 20 · Điều kiện nhập cảnh (PDF)', en: 'Article 20 · Entry requirements (PDF)'
  },
  exitRules: {
    url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/62-vbhn-vpqh.pdf#page=20',
    vi: 'Điều 27 · Điều kiện xuất cảnh (PDF)', en: 'Article 27 · Departure requirements (PDF)'
  },
  civil: checklistSources.civilExtract,
  residence: {
    url: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-chi-tiet-thu-tuc-nganh-doc.html?ma_thu_tuc=1.001437',
    vi: 'Cổng Dịch vụ công · Khai báo tạm trú', en: 'Public Service Portal · Declare a temporary stay'
  },
  trc: {
    url: 'https://vpcp.dichvucong.gov.vn/p/home/dvc-chi-tiet-thu-tuc-nganh-doc.html?ma_thu_tuc=1.003460',
    vi: 'Cổng Dịch vụ công · Nộp và nhận thẻ tạm trú', en: 'Public Service Portal · Apply for and collect a TRC'
  },
  counter: {
    url: 'https://tphcm.chinhphu.vn/ra-mat-trung-tam-phuc-vu-hanh-chinh-cong-tphcm-101251231123439763.htm',
    vi: 'Báo Chính phủ · Địa chỉ trung tâm tại TP.HCM', en: 'Government News · HCMC service centre address'
  },
  eVisa: {
    url: 'https://evisa.gov.vn/e-visa/foreigners',
    vi: 'Cục Quản lý xuất nhập cảnh · Nộp hồ sơ e-visa', en: 'Immigration Department · Apply for an e-visa'
  },
  immigration: {
    url: 'https://evisa.gov.vn/',
    vi: 'Cục Quản lý xuất nhập cảnh · Tra cứu và liên hệ', en: 'Immigration Department · Check status and contact details'
  },
  flight: {
    url: '?page=faq#faq-2',
    vi: 'Hỏi đáp · Điều kiện được hỗ trợ vé hồi hương', en: 'FAQ · Eligibility for a repatriation flight'
  },
  fv: {
    url: 'https://www.fvhospital.com/en/health-programme/work-permit-health-checkups/',
    vi: 'FV · Khám cho hồ sơ giấy phép lao động', en: 'FV · Work permit health checks'
  },
  raffles: {
    url: 'https://rafflesmedical.vn/work-permits-pre-employment-screening/',
    vi: 'Raffles Medical · Dịch vụ khám', en: 'Raffles Medical · Work permit screening'
  },
  rafflesLocations: {
    url: 'https://rafflesmedical.vn/contact-us/',
    vi: 'Raffles Medical · Địa chỉ và đặt hẹn', en: 'Raffles Medical · Locations and appointments'
  }
};

// Keep city and street together so Maps opens the intended branch in either language.
const mapPlaces = {
  civilCentre: {
    name: 'Trung tâm Phục vụ hành chính công TP.HCM',
    vi: '43 Nguyễn Văn Bá, phường Thủ Đức, TP.HCM',
    en: '43 Nguyễn Văn Bá, Thủ Đức Ward, Ho Chi Minh City'
  },
  immigrationOffice: {
    name: 'Cục Quản lý xuất nhập cảnh',
    vi: '333–335–337 Nguyễn Trãi, phường Cầu Ông Lãnh, TP.HCM',
    en: '333–335–337 Nguyễn Trãi, Cầu Ông Lãnh Ward, Ho Chi Minh City'
  },
  fv: {
    name: 'Bệnh viện FV',
    vi: '6 Nguyễn Lương Bằng, phường Tân Mỹ, TP.HCM',
    en: '6 Nguyễn Lương Bằng, Tân Mỹ Ward, Ho Chi Minh City'
  },
  rafflesSaigon: {
    name: 'Raffles Medical',
    vi: '285B Điện Biên Phủ, phường Xuân Hòa, TP.HCM',
    en: '285B Điện Biên Phủ, Xuân Hòa Ward, Ho Chi Minh City'
  },
  rafflesHanoi: {
    name: 'Raffles Medical',
    vi: '51 Xuân Diệu, phường Tây Hồ, Hà Nội',
    en: '51 Xuân Diệu, Tây Hồ Ward, Hanoi'
  },
  saigonCampus: {
    name: 'RMIT University Vietnam',
    vi: '702 Nguyễn Văn Linh, phường Tân Hưng, TP. Hồ Chí Minh',
    en: '702 Nguyen Van Linh Boulevard, Tan Hung Ward, Ho Chi Minh City'
  },
  hanoiCampus: {
    name: 'RMIT University Vietnam',
    vi: 'Tòa nhà Handi Resco, 521 Kim Mã, phường Giảng Võ, Hà Nội',
    en: 'Handi Resco Building, 521 Kim Ma, Giang Vo Ward, Hanoi'
  }
};

function mapAddress(id, lang) {
  const place = mapPlaces[id];
  const url = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(place.name + ', ' + place.vi + ', Việt Nam');
  const action = lang === 'vi' ? 'Xem trên Google Maps' : 'View on Google Maps';
  return `<a class="map-address" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${place[lang]} · ${action}" title="${action}"><svg aria-hidden="true"><use href="#i-map-pin"/></svg>${place[lang]}</a>`;
}

const discoveryCopy = {
  vi: {
    poster: 'Video hướng dẫn', upcoming: 'Video đang được chuẩn bị', contents: 'Trong hướng dẫn này',
    offices: 'Nơi làm giấy tờ', clinicTitle: 'Khám ở đâu nếu hồ sơ cần giấy sức khỏe?',
    clinicIntro: 'Hỏi Global Mobility xem hồ sơ của bạn có cần khám và cơ sở nào được chấp nhận. Các địa chỉ dưới đây có dịch vụ khám cho hồ sơ giấy phép lao động. Khi đặt hẹn, hỏi đúng loại giấy cần cấp, hồ sơ mang theo, chi phí và ngày nhận kết quả.',
    clinics: [
      ['Bệnh viện FV', ['fv'], ['fv']],
      ['Raffles Medical', ['rafflesSaigon', 'rafflesHanoi'], ['raffles', 'rafflesLocations']]
    ],
    civilTitle: 'Xin bản sao giấy kết hôn hoặc giấy khai sinh',
    civilSteps: [
      'Nếu sự kiện đã đăng ký tại Việt Nam, mở thủ tục “Cấp bản sao trích lục hộ tịch, bản sao giấy khai sinh”. Chọn cơ quan tiếp nhận và mục nộp trực tuyến. Đăng nhập bằng VNeID nếu bạn có tài khoản phù hợp.',
      'Chọn loại trích lục, điền thông tin người có tên trên giấy và nơi đã đăng ký. Đính kèm giấy tờ mà biểu mẫu yêu cầu, chọn cách nhận kết quả rồi lưu mã hồ sơ để theo dõi.',
      `Để làm trực tiếp, xem cơ quan thực hiện trên trang thủ tục. Bạn có thể hỏi Trung tâm Phục vụ hành chính công tại ${mapAddress('civilCentre', 'vi')} về điểm tiếp nhận phù hợp. Khi đi lấy giấy, mang giấy tờ tùy thân và đến đúng nơi ghi trên phiếu hẹn.`
    ],
    civilAbroad: 'Nếu giấy do nước ngoài cấp, xin bản sao từ cơ quan đã cấp. Hỏi Global Mobility về bản dịch hoặc hợp pháp hóa trước khi trả phí.',
    immigrationTitle: 'Nhận hộ chiếu, visa hoặc TRC ở đâu?',
    immigrationText: `Với hồ sơ do RMIT bảo lãnh, xem email bàn giao của Global Mobility để biết ai đi nhận và nhận ở đâu. Nếu được hẹn đến cơ quan xuất nhập cảnh, mang giấy hẹn, giấy tờ tùy thân và biên lai theo hướng dẫn. Cục Quản lý xuất nhập cảnh có địa chỉ liên hệ tại ${mapAddress('immigrationOffice', 'vi')}. Hồ sơ cấp tỉnh có điểm trả riêng ghi trên giấy hẹn.`,
    renew: {
      title: 'Gia hạn giấy tờ tại Việt Nam', overview: 'Gia hạn là gì?',
      instructionsTitle: 'Cách gia hạn giấy tờ',
      intro: 'Giấy phép lao động cho phép bạn tiếp tục làm việc. Visa hoặc thẻ tạm trú (TRC) liên quan đến thời gian bạn được ở Việt Nam. Hai loại giấy tờ có thể hết hạn vào những ngày khác nhau. Global Mobility sẽ xác nhận hồ sơ nào cần làm trước cho bạn và từng người trong gia đình.',
      links: [['trcValidity', 'trc'], ['trc', 'civil'], ['permit', 'trc'], ['trc']]
    },
    exit: {
      title: 'Xuất cảnh và nhập cảnh Việt Nam', overview: 'Bạn đang rời hay quay lại Việt Nam?',
      instructionsTitle: 'Chuẩn bị rời Việt Nam',
      intro: 'Khi kết thúc công tác, bạn và Global Mobility thống nhất ngày đi, giấy tờ cần bàn giao và vé hồi hương nếu đủ điều kiện. Nếu dự định quay lại Việt Nam, hãy kiểm tra quyền nhập cảnh cho chuyến mới trước khi đặt vé.',
      links: [['exitRules'], ['flight'], ['exitRules', 'immigration'], ['exitRules']]
    },
    arrivalTitle: 'Nếu bạn nhập cảnh hoặc quay lại Việt Nam',
    arrival: [
      ['Trước khi đặt vé', 'Kiểm tra hộ chiếu và diện nhập cảnh của từng người với Global Mobility, nhất là sau khi kết thúc công tác. Nếu nhập cảnh theo diện Việt Nam đơn phương miễn thị thực, hộ chiếu phải còn hạn ít nhất 6 tháng vào ngày nhập cảnh.', ['entryRules']],
      ['Nếu cần xin e-visa', 'Dùng hộ chiếu sẽ mang theo để khai trên cổng e-visa Việt Nam, tải ảnh chân dung và trang nhân thân. Kiểm tra cả cửa khẩu đến và đi có tiếp nhận e-visa. Lưu mã hồ sơ. Khi nhận thị thực, đối chiếu số hộ chiếu, thời hạn và số lần nhập cảnh trước khi bay.', ['eVisa', 'entryRules']],
      ['Khi đến nơi ở', 'Khi nhận phòng, xuất trình hộ chiếu và giấy tờ cư trú của từng người để nơi lưu trú khai báo. Hỏi cách lấy xác nhận. Nếu khai bằng phiếu giấy, nơi lưu trú phải chuyển phiếu trong 12 giờ kể từ khi khách đến, hoặc 24 giờ ở vùng sâu, vùng xa. Khai báo lại nếu đổi chỗ ở hoặc thay đổi thông tin hộ chiếu.', ['residence', 'stayRules']]
    ]
  },
  en: {
    poster: 'Video walkthrough', upcoming: 'Video coming soon', contents: 'In this guide',
    offices: 'Where to get your documents', clinicTitle: 'Where can I get a work permit health check?',
    clinicIntro: 'Ask Global Mobility whether you need a health certificate and which provider they accept for your application. The clinics below offer work permit health checks. When booking, confirm the certificate you need, what to bring, the fee and when you can collect it.',
    clinics: [
      ['FV Hospital', ['fv'], ['fv']],
      ['Raffles Medical', ['rafflesSaigon', 'rafflesHanoi'], ['raffles', 'rafflesLocations']]
    ],
    civilTitle: 'Get a copy of a marriage or birth record',
    civilSteps: [
      'For an event registered in Vietnam, open the civil status extract service linked below. Select the receiving authority and the online application option. Sign in with VNeID if you have an eligible account.',
      'Choose the record type and enter the name on the record and the place of registration. Attach the documents requested by the form, choose how to receive the result and keep your application code to track it.',
      `To apply in person, check the responsible authority on the procedure page. The Public Administration Service Centre at ${mapAddress('civilCentre', 'en')} can direct you to the appropriate counter. For collection, bring your ID to the location on your appointment slip.`
    ],
    civilAbroad: 'For a record issued abroad, request a copy from the issuing authority. Check translation or legalisation requirements with Global Mobility before paying for either service.',
    immigrationTitle: 'Where do I collect my passport, visa or TRC?',
    immigrationText: `For an RMIT-sponsored application, your handover email tells you who collects the documents and where. If you have an immigration appointment, follow the slip and bring the requested ID and payment receipt. The Immigration Department lists a contact office at ${mapAddress('immigrationOffice', 'en')}. Provincial applications have their own collection point on the appointment slip.`,
    renew: {
      title: 'Renew your documents in Vietnam', overview: 'What does renewal involve?',
      instructionsTitle: 'How to renew your documents',
      intro: 'Your work permit covers your employment. Your visa or temporary residence card (TRC) covers your stay in Vietnam. The expiry dates can differ. Global Mobility will confirm which application comes first for you and each family member who needs documents.',
      links: [['trcValidity', 'trc'], ['trc', 'civil'], ['permit', 'trc'], ['trc']]
    },
    exit: {
      title: 'Leaving and entering Vietnam', overview: 'Are you leaving Vietnam or coming back?',
      instructionsTitle: 'Preparing to leave Vietnam',
      intro: 'At the end of your employment, you and Global Mobility agree on your departure date, document handover and any repatriation flight you qualify for. If you plan to return, check what allows you to enter Vietnam for the new trip before booking.',
      links: [['exitRules'], ['flight'], ['exitRules', 'immigration'], ['exitRules']]
    },
    arrivalTitle: 'If you are entering or returning to Vietnam',
    arrival: [
      ['Before booking travel', 'Check each traveller’s passport and basis for entry with Global Mobility, especially after employment ends. If entering under Vietnam’s unilateral visa exemption, the passport must be valid for at least six months on arrival.', ['entryRules']],
      ['If you need an e-visa', 'Apply on Vietnam’s e-visa portal using the passport you will travel with. Upload your portrait and passport data page. Check that your arrival and departure checkpoints accept e-visas. Save your application code and check the issued visa’s passport number, dates and number of entries before flying.', ['eVisa', 'entryRules']],
      ['When you reach your accommodation', 'Show the hotel or landlord each traveller’s passport and residence documents at check-in. Ask for confirmation of the stay declaration. If the host files on paper, they have 12 hours from arrival at the accommodation, or 24 hours in remote areas. Update the declaration if you move or change passport details.', ['residence', 'stayRules']]
    ]
  }
};

const marriageCertificateGuidance = {
  vi: '<strong>Nơi xin bản sao giấy kết hôn.</strong> Nếu kết hôn đã đăng ký tại Việt Nam, bạn có thể xin bản sao trích lục kết hôn trên Cổng Dịch vụ công Quốc gia hoặc nộp hồ sơ tại Trung tâm Phục vụ hành chính công có thẩm quyền. Xem mục <strong>Cơ quan thực hiện</strong> trong trang thủ tục để biết đơn vị phụ trách và xác nhận địa chỉ tiếp nhận tại địa phương. Nếu giấy do nước ngoài cấp, hỏi cơ quan đã cấp giấy về cách xin bản sao.',
  en: '<strong>Where to get a copy of your marriage certificate.</strong> If your marriage was registered in Vietnam, request a marriage record extract through the National Public Service Portal or apply in person at the public administration service centre that handles your record. Check the responsible authority on the procedure page and confirm the address of your local receiving office. If your certificate was issued abroad, ask the issuing authority how to obtain a copy.'
};

const guideChecklists = {
  renew: [
    {
      id: 'passport', group: 'permit', sources: ['workPermit'],
      icon: 'pass-copy',
      caption: {
        vi: 'Quét toàn bộ trang có ảnh của hộ chiếu còn hạn. Giữ rõ ảnh, số hộ chiếu và ngày hết hạn.',
        en: 'Scan the whole photo page of your valid passport. Keep the photo, number and expiry date legible.'
      },
      vi: [
        'Bản sao trang nhân thân hộ chiếu',
        'Gia hạn giấy phép lao động dùng bản sao trang nhân thân của hộ chiếu còn hạn, trừ khi cơ quan xử lý truy xuất được dữ liệu. Sao hoặc quét rõ toàn trang, gồm ảnh, số hộ chiếu và ngày hết hạn.'
      ],
      en: [
        'Copy of your passport photo page',
        'Work permit renewal uses a copy of the biographical page of a valid passport, unless the authority can retrieve the record. Copy or scan the whole page clearly, including the photo, passport number and expiry date.'
      ]
    },
    {
      id: 'current-visa', group: 'residence', sources: ['trc', 'visa'],
      icon: 'id-card',
      caption: {
        vi: 'Chụp hai mặt thẻ tạm trú, hoặc lưu bản sao trang visa hay tệp thị thực điện tử.',
        en: 'Copy both sides of your residence card, or save the visa page or e-visa file.'
      },
      vi: [
        'Visa hoặc thẻ tạm trú hiện tại',
        'Chuẩn bị ảnh chụp rõ hai mặt thẻ tạm trú. Nếu đang dùng visa, lưu trang visa trong hộ chiếu hoặc tệp thị thực điện tử.',
        'Kiểm tra số giấy tờ, ngày hết hạn và số hộ chiếu đi kèm. Báo Global Mobility nếu thông tin không khớp hoặc giấy tờ sắp hết hạn. Bàn giao bản gốc theo yêu cầu của nhóm.'
      ],
      en: [
        'Current visa or TRC',
        'Prepare a clear copy of both sides of your TRC. If you hold a visa, save a copy of the visa page or the e-visa file.',
        'Check the document number, expiry date and linked passport number. Tell Global Mobility if any details differ or the document is nearly expired. Provide the original if the team requests it.'
      ]
    },
    {
      id: 'photo', group: 'permit', sources: ['photoTools', 'workPermit'],
      icon: 'camera',
      actions: ['photoTools'],
      caption: {
        vi: 'Chuẩn bị hai ảnh 4 × 6 cm nền trắng, nhìn thẳng và tháo kính. Hỏi Global Mobility nếu muốn gửi tệp ảnh.',
        en: 'Prepare two 4 × 6 cm photos on a white background. Face the camera with glasses off. Ask if you can send a digital photo.'
      },
      vi: [
        'Ảnh giấy phép lao động',
        '<strong>Gia hạn giấy phép lao động.</strong> Điều 28 yêu cầu <strong>hai ảnh màu 4 × 6 cm</strong> hoặc tệp ảnh theo quy cách tương ứng. Dùng nền trắng, nhìn thẳng, tháo kính và để đầu trần, trừ khi che đầu vì lý do tôn giáo. Global Mobility sẽ cho biết có thể dùng ảnh từ cơ sở dữ liệu hay cần gửi ảnh mới.',
        '<strong>Tự chụp.</strong> Có thể chuẩn bị ảnh tại nhà để Global Mobility kiểm tra trước. Đặt máy ngang tầm mắt, đứng trước nền trắng trơn, dùng ánh sáng đều và tránh bóng đổ. Giữ rõ mặt và vai, bỏ bộ lọc và cắt theo đúng tỷ lệ. Hỏi nhóm cần tệp hay ảnh in trước khi gửi.'
      ],
      en: [
        'Work permit photos',
        '<strong>Work permit renewal.</strong> Article 28 specifies <strong>two 4 × 6 cm colour photos</strong> or an image file to that specification. Use a white background, face the camera, remove glasses and keep your head uncovered unless you wear a religious head covering. Global Mobility can tell you whether an existing database photo can be used.',
        '<strong>Taking your own photo.</strong> You can prepare a photo at home for Global Mobility to check. Put the camera at eye level, use a plain white wall and even light, and avoid shadows. Keep your face and shoulders clear, skip filters and crop to the correct ratio. Ask whether the team needs a file or prints.'
      ]
    },
    {
      id: 'health', group: 'permit', sources: ['clinicDirectory', 'clinicContact', 'workPermit'],
      icon: 'medical',
      actions: ['fvBooking', 'rafflesBooking'],
      caption: {
        vi: 'Chỉ đặt khám khi Global Mobility xác nhận bạn cần giấy sức khỏe. Hỏi cơ sở nào được chấp nhận và cần mang theo mẫu giấy nào.',
        en: 'Book only if Global Mobility confirms you need a health certificate. Check which provider they accept and which form to bring.'
      },
      vi: [
        'Giấy khám sức khỏe nếu được yêu cầu',
        'Danh mục hồ sơ gia hạn giấy phép lao động tại Điều 28 đã bỏ giấy khám sức khỏe. Chỉ đặt lịch khám khi Global Mobility xác nhận hồ sơ của bạn cần giấy này.',
        'Nếu làm hồ sơ cấp giấy phép mới và cần nộp giấy khám, dùng giấy do cơ sở có thẩm quyền cấp trong vòng 12 tháng tính đến ngày nộp. Trước khi đặt lịch, trả lời email Global Mobility để xin danh sách phòng khám và mẫu giấy. Với giấy cấp ở nước ngoài, hỏi nhóm về yêu cầu dịch hoặc chứng thực.'
      ],
      en: [
        'Health certificate if requested',
        'Article 28’s work permit renewal checklist omits the health certificate. Book a health check only after Global Mobility confirms that your application requires one.',
        'For a new work permit application that requires a certificate, use one issued by an authorised medical provider within 12 months of filing. Reply to your Global Mobility email for the clinic list and the right form before booking. For an overseas certificate, ask the team about translation or authentication.'
      ]
    },
    {
      id: 'address', group: 'residence', sources: ['residence', 'residencePaper'],
      icon: 'home',
      caption: {
        vi: 'Xin chủ nhà hoặc nơi lưu trú bản khai tạm trú đã nộp. Đối chiếu họ tên, số hộ chiếu và địa chỉ.',
        en: 'Ask your host for the filed residence declaration. Check your name, passport number and address.'
      },
      vi: [
        'Xác nhận địa chỉ đang ở',
        'Nếu email yêu cầu chứng minh địa chỉ, hỏi chủ nhà hoặc đơn vị quản lý chỗ ở để lấy thông tin khai báo tạm trú đã nộp cho địa chỉ hiện tại. Kiểm tra họ tên, số hộ chiếu và địa chỉ.',
        'Nếu mới chuyển nhà hoặc đổi hộ chiếu, kiểm tra thông tin đã được cập nhật. Hỏi Global Mobility họ cần bản in khai báo trực tuyến hay giấy theo mẫu NA17.'
      ],
      en: [
        'Proof of current address',
        'If your email asks for proof of address, ask your landlord or accommodation manager for the temporary residence declaration for your current address. Check your name, passport number and address.',
        'If you have moved or changed passports, check that the record is up to date. Ask Global Mobility whether they need a printout of the online declaration or the paper NA17 form.'
      ]
    },
    {
      id: 'police-check', group: 'permit', sources: ['workPermit', 'policeCheck'],
      icon: 'shield-check',
      caption: {
        vi: 'Nếu được yêu cầu, hỏi Global Mobility loại phiếu và nước cấp trước khi nộp đơn.',
        en: 'If requested, confirm the certificate type and issuing country with Global Mobility before applying.'
      },
      vi: [
        'Phiếu lý lịch tư pháp nếu được yêu cầu',
        'Phiếu lý lịch tư pháp thuộc hồ sơ cấp mới theo Điều 19. Hồ sơ gia hạn theo Điều 28 dùng danh mục riêng. Nếu Global Mobility yêu cầu phiếu, hỏi nhóm cần loại nào và do nước nào cấp trước khi đi xin.',
        'Với hồ sơ cấp mới cần nộp phiếu, văn bản phải được cấp trong vòng 6 tháng tính đến ngày nộp. Nếu xin phiếu tại Việt Nam, chuẩn bị thông tin hộ chiếu và làm theo hướng dẫn nộp hoặc đối chiếu trên Cổng Dịch vụ công Quốc gia.'
      ],
      en: [
        'Criminal record certificate if requested',
        'Article 28 lists work permit renewal documents. Criminal record evidence is part of other procedures such as a new permit under Article 19. If Global Mobility requests it, ask which type of certificate and issuing country they need before applying.',
        'For a new permit requiring a certificate, it must be issued within six months of filing. If applying for the certificate in Vietnam, have your passport information ready and follow the National Public Service Portal’s submission and verification instructions.'
      ]
    },
    {
      id: 'family', group: 'residence', sources: ['civilExtract', 'trc'],
      icon: 'team',
      caption: {
        vi: 'Chuẩn bị riêng cho từng người. Có thể cần giấy kết hôn cho vợ/chồng, giấy khai sinh hoặc giấy tờ nhận con nuôi cho con.',
        en: 'Prepare a set for each dependant. You may need a marriage certificate for a spouse or a birth or adoption certificate for a child.'
      },
      vi: [
        'Giấy tờ quan hệ gia đình nếu áp dụng',
        'Nếu làm hồ sơ cho người phụ thuộc, chuẩn bị riêng cho từng người. Có thể cần hộ chiếu, visa hoặc TRC hiện tại, giấy đăng ký kết hôn cho vợ hoặc chồng, giấy khai sinh hoặc giấy tờ nhận con nuôi cho con.',
        marriageCertificateGuidance.vi,
        'Sao rõ toàn bộ trang có thông tin. Hỏi Global Mobility trước khi dịch, chứng thực hoặc hợp pháp hóa lãnh sự vì yêu cầu tùy loại giấy tờ và nơi cấp.'
      ],
      en: [
        'Proof of relationship for dependants, if applicable',
        'Prepare a separate set for each dependant applying. This may include their passport, current visa or TRC, a marriage certificate for a spouse, or a birth or adoption certificate for a child.',
        marriageCertificateGuidance.en,
        'Copy every page containing relevant details. Ask Global Mobility before arranging translation, certification or consular legalisation because the requirements depend on the document and issuing country.'
      ]
    },
    {
      id: 'work-permit', group: 'permit', sources: ['workPermit', 'trc'],
      icon: 'bag',
      caption: {
        vi: 'Sao giấy phép lao động còn hạn. Báo Global Mobility nếu thông tin công việc hoặc hộ chiếu đã thay đổi.',
        en: 'Copy your current work permit. Tell Global Mobility if your job or passport details have changed.'
      },
      vi: [
        'Giấy phép lao động hiện tại',
        'Chuẩn bị bản sao rõ của giấy phép lao động còn hạn. Điều 28 cho phép dùng thông tin có sẵn nếu cơ quan xử lý truy xuất được từ cơ sở dữ liệu.',
        'Theo Điều 29, đơn vị sử dụng lao động nộp hồ sơ trong khoảng từ 90 ngày đến ít nhất 10 ngày làm việc trước khi giấy phép hết hạn. Gửi giấy tờ theo hạn trong email và báo sớm nếu thông tin hộ chiếu hoặc công việc đã thay đổi.',
        'Global Mobility chuẩn bị Mẫu số 03. Nếu hình thức làm việc của bạn cần thêm giấy tờ, như văn bản cử sang Việt Nam hoặc hợp đồng cung cấp dịch vụ, nhóm sẽ xác nhận giấy nào cần bản gốc, bản sao chứng thực hoặc bản sao kèm bản gốc để đối chiếu.'
      ],
      en: [
        'Current work permit',
        'Prepare a clear copy of your current, unexpired work permit. Article 28 allows the authority to use the existing database record when it is available.',
        'Under Article 29, your employer files no earlier than 90 days and at least 10 working days before your permit expires. Send your documents by the deadline in your email. Flag any changes to your passport or employment details.',
        'Global Mobility prepares Form 03. If your work arrangement requires extra evidence, such as an assignment letter or a service agreement, the team will confirm whether they need the original, a certified copy, or a copy with the original for comparison.'
      ]
    },
    {
      id: 'passport-original', group: 'residence', sources: ['trc', 'trcValidity', 'visa'],
      icon: 'pass',
      caption: {
        vi: 'Kiểm tra ngày hết hạn. Giữ hộ chiếu gốc cho đến lịch bàn giao Global Mobility gửi.',
        en: 'Check the expiry date. Keep your original passport until the handover arranged by Global Mobility.'
      },
      vi: [
        'Hộ chiếu gốc',
        'Hồ sơ thị thực hoặc thẻ tạm trú yêu cầu hộ chiếu gốc theo thủ tục tương ứng. Bàn giao theo lịch Global Mobility hướng dẫn. Báo sớm nếu bạn vừa đổi hộ chiếu hoặc giấy tờ hiện tại còn gắn với hộ chiếu cũ.',
        'Khi xin thẻ tạm trú, thời hạn thẻ được cấp phải ngắn hơn thời hạn còn lại của hộ chiếu ít nhất 30 ngày.'
      ],
      en: [
        'Original passport',
        'The published visa and TRC procedures require the original passport. Hand it over when Global Mobility asks. Tell the team if you recently renewed your passport or your current documents are linked to the old one.',
        'A new TRC must expire at least 30 days before your passport expires.'
      ]
    },
    {
      id: 'trc-photo', group: 'residence', sources: ['photoTools', 'trc', 'visa'],
      icon: 'portrait',
      actions: ['photoTools'],
      caption: {
        vi: 'Chuẩn bị hai ảnh 2 × 3 cm nền trắng. Dán một ảnh vào mẫu NA8 và để rời ảnh còn lại.',
        en: 'Prepare two 2 × 3 cm photos on a white background. Attach one to form NA8 and keep the other loose.'
      },
      vi: [
        'Ảnh thẻ tạm trú (TRC)',
        'Chuẩn bị <strong>hai ảnh 2 × 3 cm</strong>. Một ảnh dán vào mẫu NA8, một ảnh để rời. Nếu nhóm đang làm thủ tục visa khác, xác nhận quy cách ảnh cho đúng hồ sơ.',
        'Có thể chuẩn bị ảnh tại nhà để Global Mobility kiểm tra trước. Dùng nền trắng trơn, ánh sáng đều và đặt máy ngang tầm mắt. Hỏi nhóm cần tệp hay ảnh in trước khi gửi.'
      ],
      en: [
        'Temporary residence card (TRC) photos',
        'Prepare <strong>two 2 × 3 cm photos</strong>. Attach one to form NA8 and keep the other loose. If the team is handling a different visa procedure, confirm the photo requirements for that application.',
        'You can prepare a photo at home for Global Mobility to check. Use a plain white wall and even light, and place the camera at eye level. Ask whether the team needs a file or prints.'
      ]
    }
  ],
  exit: [
    {
      id: 'passport', group: 'departure', sources: ['visa'],
      icon: 'pass',
      caption: {
        vi: 'Đối chiếu họ tên và số hộ chiếu với thông tin đặt vé. Sao trang có ảnh nếu được yêu cầu.',
        en: 'Match your name and passport number to the flight booking. Copy the photo page if requested.'
      },
      vi: [
        'Hộ chiếu',
        'Chuẩn bị hộ chiếu còn hạn và bản chụp rõ trang nhân thân nếu nhóm yêu cầu. Kiểm tra họ tên và số hộ chiếu trùng với thông tin dùng để đặt vé.',
        'Nếu cần visa xuất cảnh, Global Mobility sẽ hướng dẫn thời điểm bàn giao hộ chiếu gốc và lịch nhận lại. Báo sớm nếu hộ chiếu gần hết hạn hoặc đã được cấp mới. Kiểm tra hộ chiếu riêng của từng người đi cùng.'
      ],
      en: [
        'Passport',
        'Have a valid passport ready and make a clear copy of its biographical page if the team requests it. Check that the name and passport number match the details used for booking.',
        'If you need an exit visa, Global Mobility will tell you when to hand over and collect your original passport. Flag a recent renewal or upcoming expiry. Check the passport for each accompanying traveller.'
      ]
    },
    {
      id: 'current-trc', group: 'departure',
      icon: 'id-card',
      caption: {
        vi: 'Chuẩn bị thẻ gốc và bản chụp hai mặt, hoặc bản sao visa. Báo Global Mobility ngày hết hạn.',
        en: 'Have your card and copies of both sides ready, or save a copy of your visa. Share its expiry date with Global Mobility.'
      },
      vi: [
        'Thẻ tạm trú (TRC) hoặc visa hiện tại',
        'Nếu có TRC, chuẩn bị thẻ gốc và bản chụp hai mặt. Nếu đang dùng visa, chuẩn bị bản sao visa hoặc tệp thị thực điện tử.',
        'Gửi ngày hết hạn và báo ngay nếu thẻ bị mất, giấy tờ đã hết hạn hoặc nhân viên và người phụ thuộc có ngày hết hạn khác nhau. Global Mobility sẽ xác nhận thời điểm cần bàn giao bản gốc.'
      ],
      en: [
        'Current TRC or visa',
        'If you hold a TRC, have the original and a copy of both sides ready. If you hold a visa, prepare a copy of the visa page or e-visa.',
        'Share the expiry date and flag a lost card, an expired document, or different expiry dates for you and your dependants. Global Mobility will confirm when they need any originals.'
      ]
    },
    {
      id: 'forms', group: 'departure', sources: ['visa'],
      icon: 'file',
      caption: {
        vi: 'Điền biểu mẫu Global Mobility gửi. Đối chiếu số hộ chiếu, ngày đi và những chỗ cần ký.',
        en: 'Use the forms Global Mobility sends. Check your passport number, departure date and where to sign.'
      },
      vi: [
        'Biểu mẫu theo yêu cầu',
        'Dùng mẫu và hướng dẫn ký do Global Mobility gửi. NA5 là mẫu trong thủ tục thị thực hoặc gia hạn tạm trú tại Việt Nam. Nhóm sẽ xác nhận mẫu phù hợp với trường hợp xuất cảnh của bạn.',
        'Điền họ tên, số hộ chiếu và ngày dự kiến rời Việt Nam nhất quán với giấy tờ. Hỏi nhóm phần nào bạn cần ký và phần nào do RMIT hoàn tất.'
      ],
      en: [
        'Required forms',
        'Use the forms and signing instructions from Global Mobility. NA5 is a form in the published Vietnamese visa or stay extension procedure. The team will confirm what your departure case needs.',
        'Use the same name, passport number and planned departure date across your paperwork. Check which sections you need to sign and which RMIT completes.'
      ]
    },
    {
      id: 'residence', group: 'departure', sources: ['residence', 'residencePaper'],
      icon: 'home',
      caption: {
        vi: 'Xin chủ nhà hoặc khách sạn bản khai tạm trú tại địa chỉ hiện tại cho những người có tên trong hồ sơ.',
        en: 'Ask your landlord or hotel for the filed residence declaration covering the people named in your application.'
      },
      vi: [
        'Khai báo tạm trú tại địa chỉ hiện tại',
        'Nhờ chủ nhà, khách sạn hoặc đơn vị quản lý chỗ ở lấy thông tin khai báo đã nộp. Xác minh họ tên, số hộ chiếu và địa chỉ đang ở của bạn và người đi cùng nếu được yêu cầu.',
        'Khai báo có thể thực hiện trực tuyến hoặc theo mẫu NA17 tại công an cấp xã nơi lưu trú. Xác nhận với Global Mobility loại bản in hoặc bản xác nhận họ cần cho hồ sơ của bạn.'
      ],
      en: [
        'Temporary residence declaration',
        'Ask your landlord, hotel or accommodation manager for the submitted declaration. Verify the names, passport numbers and current address for you and any accompanying dependants requested.',
        'Declarations can be made online or on paper using form NA17 with the local police. Confirm with Global Mobility which printout or acknowledgement they need for your case.'
      ]
    },
    {
      id: 'dependants', group: 'family', sources: ['civilExtract', 'familyFaq'],
      icon: 'team',
      caption: {
        vi: 'Liệt kê người đi cùng theo tên trên hộ chiếu. Chuẩn bị bản sao hộ chiếu, visa hoặc TRC và giấy tờ quan hệ nếu được yêu cầu.',
        en: 'List each traveller by their passport name. Prepare copies of their passport, visa or TRC and proof of relationship if requested.'
      },
      vi: [
        'Giấy tờ của người phụ thuộc và giấy tờ bổ sung',
        'Liệt kê từng người đi cùng theo đúng họ tên trên hộ chiếu. Chuẩn bị bản chụp trang nhân thân và visa hoặc TRC hiện tại cho từng người nếu được yêu cầu.',
        'Để xét hỗ trợ hồi hương, Global Mobility có thể yêu cầu giấy đăng ký kết hôn, khai sinh hoặc giấy tờ nhận con nuôi để xác nhận quan hệ. Hỏi nhóm về định dạng, bản gốc hoặc bản dịch trước khi gửi.',
        marriageCertificateGuidance.vi
      ],
      en: [
        'Dependant details and additional documents',
        'List each accompanying dependant using the full name on their passport. If requested, prepare a copy of each passport’s biographical page and current visa or TRC.',
        'For repatriation support, Global Mobility may request a marriage, birth or adoption certificate as proof of relationship. Ask about format, originals and translation before sending.',
        marriageCertificateGuidance.en
      ]
    }
  ]
};

const guidePlanningCopy = {
  vi: {
    title: 'Lịch & mốc thời gian',
    introduction: 'Chọn ngày để xem hoặc thêm sự kiện.',
    renew: {
      hint: 'Ngày trên giấy phép giúp bạn biết khi nào cần chuẩn bị hồ sơ.',
      fields: [
        ['permitExpiry', 'Ngày giấy phép lao động hết hạn'],
        ['emailCheck', 'Ngày bạn muốn kiểm tra email Global Mobility'],
        ['documentsDue', 'Hạn gửi hồ sơ theo email Global Mobility']
      ]
    },
    exit: {
      hint: 'Bạn có thể nhập những ngày đã biết để đối chiếu kế hoạch bay.',
      fields: [
        ['flight', 'Ngày bay dự kiến'],
        ['lastDay', 'Ngày làm việc cuối (nếu xin vé hồi hương)'],
        ['visaExpiry', 'Ngày visa xuất cảnh hết hạn (nếu có)'],
        ['documentsDue', 'Hạn gửi hồ sơ theo email Global Mobility']
      ]
    },
    editDates: 'Thêm hoặc sửa mốc ngày',
    localSave: 'Ngày và tiến độ chuẩn bị được lưu trong trình duyệt này.',
    calendar: {
      previous: 'Tháng trước', next: 'Tháng sau', today: 'Hôm nay',
      monthList: 'Sự kiện trong tháng', showMonth: 'Xem cả tháng',
      add: 'Thêm sự kiện', edit: 'Sửa sự kiện', save: 'Lưu sự kiện', cancel: 'Hủy', remove: 'Xóa khỏi lịch…',
      title: 'Tên sự kiện', date: 'Ngày', time: 'Giờ bắt đầu (Việt Nam)', category: 'Phân loại',
      categories: { document: 'Giấy tờ', deadline: 'Hạn chót', appointment: 'Lịch hẹn', travel: 'Đi lại', personal: 'Cá nhân' },
      selected: 'Đang chọn', exportLabel: 'Thêm vào lịch', milestoneSettings: 'Đặt mốc hồ sơ cho ngày này',
      deleteTitle: 'Xóa sự kiện khỏi lịch?', confirmRemove: 'Xóa khỏi lịch', keep: 'Giữ sự kiện',
      sourceHint: 'Tên và ngày lấy từ mốc hồ sơ hoặc kế hoạch đã lưu. Bạn có thể đổi giờ nhắc và phân loại tại đây.',
      sourceRemove: 'Bạn vẫn có thể xem mốc gốc trong hồ sơ hoặc kế hoạch đã lưu.',
      saved: 'Đã lưu sự kiện.', removed: 'Đã xóa sự kiện khỏi lịch.', saveError: 'Chưa lưu được thay đổi. Kiểm tra quyền lưu trữ của trình duyệt rồi thử lại.',
      missing: 'Sự kiện này đã được xóa hoặc thay đổi ở tab khác.', titleNeeded: 'Nhập tên cho sự kiện.',
      emptyMonth: 'Chưa có sự kiện trong tháng này.',
      emptyDay: 'Chưa có sự kiện vào ngày này.',
      setDate: 'Dùng ngày này cho', chooseDateType: 'Chọn một mốc', saveDate: 'Lưu mốc',
      eventCount: count => `${count} sự kiện`,
      addReminder: (provider, title) => `Thêm sự kiện ${title} vào ${provider}`,
      reminderNote: 'Lời nhắc kéo dài một giờ theo giờ Việt Nam.',
      reminderDescription: 'Mốc trong kế hoạch cá nhân Global Mobility của bạn. Xác nhận các hạn và hướng dẫn hồ sơ với Global Mobility.',
      events: {
        permitExpiry: 'Giấy phép lao động hết hạn', filingStart: 'Ngày có thể bắt đầu nộp hồ sơ gia hạn',
        emailCheck: 'Kiểm tra email từ Global Mobility', documentsDue: 'Gửi hồ sơ cho Global Mobility',
        flight: 'Chuyến bay dự kiến', lastDay: 'Ngày làm việc cuối',
        visaExpiry: 'Visa xuất cảnh hết hạn', latestFlight: 'Ngày bay muộn nhất theo các mốc đã nhập'
      }
    },
    documents: {
      groupNavigation: 'Các nhóm giấy tờ',
      groupLinks: { permit: 'Giấy phép lao động', residence: 'Visa và TRC', departure: 'Giấy tờ xuất cảnh', family: 'Người phụ thuộc' },
      groups: {
        permit: ['Hồ sơ giấy phép lao động', 'Chuẩn bị các mục Global Mobility yêu cầu cho bước gia hạn.'],
        residence: ['Hồ sơ visa hoặc thẻ tạm trú', 'Global Mobility sẽ hướng dẫn thời điểm bàn giao hộ chiếu gốc và giấy tờ.'],
        departure: ['Giấy tờ xuất cảnh', 'Đối chiếu danh sách với hướng dẫn Global Mobility gửi cho bạn.'],
        family: ['Giấy tờ cho người phụ thuộc', 'Chuẩn bị nếu có người đi cùng và Global Mobility yêu cầu.']
      },
      completed: 'Đã hoàn thành', viewCompleted: 'Xem mục đã hoàn thành',
      undoHint: 'Bỏ tích để đưa giấy tờ về nhóm cần chuẩn bị.', allReady: 'Bạn đã chuẩn bị đủ giấy tờ trong danh sách này.',
      ready: 'Đã chuẩn bị', requirements: 'Xem yêu cầu',
      progress: (ready, total) => `Đã chuẩn bị ${ready}/${total} mục`
    },
    renewalEarly: date => `Đơn vị sử dụng lao động có thể nộp hồ sơ sớm nhất vào ${date}. Hãy chuẩn bị theo lịch trong email Global Mobility.`,
    renewalOpen: 'Đã vào khoảng 90 ngày trước hạn. Global Mobility cần nộp hồ sơ ít nhất 10 ngày làm việc trước khi giấy phép hết hạn. Hỏi nhóm để xác nhận hạn gửi giấy tờ.',
    renewalSoon: 'Ngày hết hạn đã gần. Liên hệ Global Mobility sớm để kiểm tra còn đủ thời gian nộp hồ sơ theo mốc 10 ngày làm việc hay không.',
    renewalExpired: 'Ngày hết hạn là hôm nay hoặc đã qua. Liên hệ Global Mobility để được hướng dẫn theo hồ sơ của bạn.',
    departureLimit: date => `Theo các mốc bạn đã nhập, ngày bay muộn nhất là ${date}.`,
    flightPast: 'Ngày dự kiến bay đã qua. Hãy kiểm tra lại ngày bạn nhập.',
    flightBeforeWork: 'Ngày bay sớm hơn ngày làm việc cuối cùng. Hãy xác nhận lại kế hoạch với Global Mobility.',
    flightLate: 'Ngày bay dự kiến vượt mốc bạn đã nhập. Hãy trao đổi với Global Mobility trước khi chốt vé.',
    flightMatches: 'Ngày bay dự kiến phù hợp với các mốc bạn đã nhập. Nhờ Global Mobility xác nhận lịch cuối cùng trước khi chốt vé.',
    flightNeedsDates: 'Thêm ngày làm việc cuối hoặc ngày visa xuất cảnh hết hạn để kiểm tra ngày bay.',
  },
  en: {
    title: 'Calendar and key dates',
    introduction: 'Select a day to view or add an event.',
    renew: {
      hint: 'Use the expiry date on your work permit to plan when to prepare your documents.',
      fields: [
        ['permitExpiry', 'Work permit expiry date'],
        ['emailCheck', 'Date to check your Global Mobility email'],
        ['documentsDue', 'Document deadline from your Global Mobility email']
      ]
    },
    exit: {
      hint: 'Enter the dates you know to check your travel plan.',
      fields: [
        ['flight', 'Planned flight date'],
        ['lastDay', 'Last working day (for repatriation travel)'],
        ['visaExpiry', 'Exit visa expiry date (if applicable)'],
        ['documentsDue', 'Document deadline from your Global Mobility email']
      ]
    },
    editDates: 'Add or edit dates',
    localSave: 'Your dates and checklist progress are saved in this browser.',
    calendar: {
      previous: 'Previous month', next: 'Next month', today: 'Today',
      monthList: 'Events this month', showMonth: 'Show the whole month',
      add: 'Add event', edit: 'Edit event', save: 'Save event', cancel: 'Cancel', remove: 'Remove from calendar…',
      title: 'Event name', date: 'Date', time: 'Start time (Vietnam)', category: 'Category',
      categories: { document: 'Documents', deadline: 'Deadline', appointment: 'Appointment', travel: 'Travel', personal: 'Personal' },
      selected: 'Selected', exportLabel: 'Add to calendar', milestoneSettings: 'Set a document milestone for this date',
      deleteTitle: 'Remove this event from your calendar?', confirmRemove: 'Remove from calendar', keep: 'Keep event',
      sourceHint: 'The name and date come from your key dates or saved plan. You can change the reminder time and category here.',
      sourceRemove: 'The original milestone stays in your key dates or saved plan.',
      saved: 'Event saved.', removed: 'Event removed from this calendar.', saveError: 'Changes could not be saved. Check your browser’s storage permissions and try again.',
      missing: 'This event was removed or changed in another tab.', titleNeeded: 'Enter a name for the event.',
      emptyMonth: 'No events this month.',
      emptyDay: 'No events on this date.',
      setDate: 'Use this date for', chooseDateType: 'Choose a milestone', saveDate: 'Save milestone',
      eventCount: count => `${count} ${count === 1 ? 'event' : 'events'}`,
      addReminder: (provider, title) => `Add ${title} to ${provider}`,
      reminderNote: 'Reminders last one hour, in Vietnam time.',
      reminderDescription: 'A milestone in your personal Global Mobility plan. Confirm document requirements and deadlines with Global Mobility.',
      events: {
        permitExpiry: 'Work permit expires', filingStart: 'Earliest date to file for renewal',
        emailCheck: 'Check your Global Mobility email', documentsDue: 'Send your documents to Global Mobility',
        flight: 'Planned flight', lastDay: 'Last working day',
        visaExpiry: 'Exit visa expires', latestFlight: 'Latest flight date based on your entries'
      }
    },
    documents: {
      groupNavigation: 'Document groups',
      groupLinks: { permit: 'Work permit', residence: 'Visa and TRC', departure: 'Departure documents', family: 'Dependants' },
      groups: {
        permit: ['Work permit documents', 'Prepare the items Global Mobility requests for your renewal.'],
        residence: ['Visa and temporary residence card documents', 'Global Mobility will tell you when to hand over your original passport and documents.'],
        departure: ['Departure documents', 'Check this list against the instructions from Global Mobility.'],
        family: ['Dependant documents', 'Prepare these if people are travelling with you and Global Mobility requests them.']
      },
      completed: 'Completed', viewCompleted: 'View completed items',
      undoHint: 'Uncheck a document to move it back to its group.', allReady: 'Every document on this checklist is ready.',
      ready: 'Ready', requirements: 'View requirements',
      progress: (ready, total) => `${ready} of ${total} items ready`
    },
    renewalEarly: date => `Your employer can file from ${date}. Prepare your documents by the dates in your Global Mobility email.`,
    renewalOpen: 'You’re within 90 days of expiry. Global Mobility needs to file at least 10 working days before your permit expires. Ask the team when to send your documents.',
    renewalSoon: 'Your permit expiry is close. Contact Global Mobility soon to check whether there is still time to file at least 10 working days before expiry.',
    renewalExpired: 'Your permit expires today or has already expired. Contact Global Mobility for guidance on your case.',
    departureLimit: date => `Based on the dates you entered, the latest flight date is ${date}.`,
    flightPast: 'This planned flight date has passed. Check the date you entered.',
    flightBeforeWork: 'Your planned flight is before your last working day. Confirm your plans with Global Mobility.',
    flightLate: 'Your planned flight is later than the dates allow. Speak to Global Mobility before confirming a booking.',
    flightMatches: 'Your planned flight fits the dates you entered. Confirm the final timing with Global Mobility before booking.',
    flightNeedsDates: 'Add your last working day or exit visa expiry date to check your planned flight.',
  },
};

const planDetails = {
  vi: {
    topics: { renew: 'Gia hạn giấy tờ', exit: 'Xuất cảnh và hồi hương' },
    howTo: [
      ['pass', 'Chọn thủ tục', 'Chọn gia hạn giấy tờ hoặc chuẩn bị rời Việt Nam.'],
      ['team', 'Chọn người làm hồ sơ', 'Thêm vợ, chồng hoặc con nếu bạn chuẩn bị giấy tờ cho gia đình.'],
      ['calendar', 'Chọn ngày và xem kế hoạch', 'Chọn ngày bắt đầu. Bạn có thể chỉnh lịch trình, lưu vào bảng theo dõi hoặc tải về.']
    ],
    advice: {
      photo: ['Xem quy cách ảnh hồ sơ', 'Kiểm tra kích thước theo loại giấy tờ và xem hướng dẫn tự chụp.'],
      travel: ['Xác nhận lịch đi lại trước', 'Báo Global Mobility về chuyến đi sắp tới trước khi nộp hồ sơ. Tạm dừng đi lại khi visa hoặc TRC đang được xử lý.'],
      trc: ['Chuẩn bị giấy tờ visa hoặc TRC', 'Đối chiếu thẻ hoặc visa đang dùng và chuẩn bị hộ chiếu gốc khi Global Mobility yêu cầu.'],
      flight: ['Kiểm tra hỗ trợ vé hồi hương', 'Nếu bạn đủ điều kiện, Global Mobility sẽ sắp xếp vé qua nhà cung cấp của RMIT. Hỏi nhóm trước khi đặt vé.'],
      visa: ['Xác nhận visa xuất cảnh', 'Hỏi Global Mobility bạn có cần visa xuất cảnh và khi nào cần bàn giao hộ chiếu.'],
      dependants: ['Kiểm tra giấy tờ cho người phụ thuộc', 'Đối chiếu giấy tờ của từng người và hỏi Global Mobility cần bổ sung gì.']
    }
  },
  en: {
    topics: { renew: 'Document renewal', exit: 'Departure and repatriation' },
    howTo: [
      ['pass', 'Choose your goal', 'Select document renewal or departure from Vietnam.'],
      ['team', 'Choose who to include', 'Add your spouse or children if you’re preparing documents for your family.'],
      ['calendar', 'Set dates and see your plan', 'Choose when to start. You can edit your timeline, save it to Dashboard or download it.']
    ],
    advice: {
      photo: ['Check application photo requirements', 'Check the dimensions for your document and see how to take your own photo.'],
      travel: ['Check upcoming travel first', 'Tell Global Mobility about upcoming travel before submitting your documents. Pause travel while your visa or TRC is being processed.'],
      trc: ['Prepare your visa or TRC documents', 'Check your current card or visa and have your passport ready when Global Mobility asks for it.'],
      flight: ['Check repatriation flight support', 'If you’re eligible, Global Mobility arranges travel through RMIT’s provider. Check with the team before booking.'],
      visa: ['Confirm your exit visa arrangements', 'Ask Global Mobility whether you need an exit visa and when to hand over your passport.'],
      dependants: ['Check documents for dependants', 'Review the checklist for each dependant and ask Global Mobility what else to prepare.']
    }
  }
};

const timelineTasks = {
  en: {
    renewReview: ['Check your renewal instructions', 'Compare the expiry dates on your documents with the instructions in your Global Mobility email.'],
    exitReview: ['Confirm your departure arrangements', 'Share your last working day and intended travel date with Global Mobility. Ask which documents to prepare.'],
    photo: ['Prepare an application photo', 'Confirm the size and format with the receiving office. Then use the photo tool or arrange a studio visit.'],
    address: ['Check your residence declaration', 'Check that your current address matches the temporary residence declaration requested for your case.'],
    clinic: ['Confirm the health check', 'Ask Global Mobility whether a certificate is needed and which clinics you can visit before booking.'],
    flight: ['Check your flight arrangements', 'Confirm eligibility and the booking process with Global Mobility before buying a ticket.'],
    spouse: ['Prepare your spouse’s documents', 'Check your spouse’s passport and current visa or temporary residence card. Ask Global Mobility whether to include a marriage certificate.'],
    child: ['Prepare your child’s documents', 'Check each child’s passport and current visa or temporary residence card. Ask Global Mobility which birth or adoption records to include.'],
    family: ['Check documents for dependants', 'Ask Global Mobility which documents to prepare for each person.'],
    renewSend: ['Prepare the renewal handover', 'Check the list in your email and confirm how and when to send the requested documents.'],
    exitSend: ['Arrange the document handover', 'Confirm which forms to sign, where to hand over your passport and when you can collect it.'],
    renewTrack: ['Check for a renewal update', 'Look for requests for more information or collection instructions in your email.'],
    exitTrack: ['Review your travel documents', 'Check your passport and visa dates with Global Mobility before confirming travel.']
  },
  vi: {
    renewReview: ['Kiểm tra hướng dẫn gia hạn', 'Đối chiếu ngày hết hạn trên giấy tờ với hướng dẫn trong email của Global Mobility.'],
    exitReview: ['Xác nhận kế hoạch xuất cảnh', 'Báo Global Mobility ngày làm việc cuối và ngày dự kiến đi. Hỏi nhóm những giấy tờ cần chuẩn bị.'],
    photo: ['Chuẩn bị ảnh hồ sơ', 'Hỏi nơi nhận hồ sơ về kích thước và định dạng ảnh. Sau đó dùng công cụ chụp ảnh trên web hoặc đến tiệm.'],
    address: ['Kiểm tra khai báo tạm trú', 'Đối chiếu địa chỉ hiện tại với thông tin trên giấy khai báo tạm trú được yêu cầu cho hồ sơ của bạn.'],
    clinic: ['Xác nhận lịch khám sức khỏe', 'Trước khi đặt lịch, hỏi Global Mobility có cần giấy khám sức khỏe không và có thể khám ở đâu.'],
    flight: ['Kiểm tra phương án đặt vé', 'Xác nhận điều kiện hỗ trợ và cách đặt vé với Global Mobility trước khi mua vé.'],
    spouse: ['Chuẩn bị giấy tờ cho vợ hoặc chồng', 'Kiểm tra hộ chiếu và visa hoặc thẻ tạm trú hiện tại của vợ hoặc chồng. Hỏi Global Mobility xem có cần nộp giấy đăng ký kết hôn không.'],
    child: ['Chuẩn bị giấy tờ cho con', 'Kiểm tra hộ chiếu và visa hoặc thẻ tạm trú hiện tại của từng con. Hỏi Global Mobility xem cần nộp giấy khai sinh hoặc giấy tờ nhận con nuôi nào.'],
    family: ['Kiểm tra giấy tờ cho người phụ thuộc', 'Hỏi Global Mobility cần chuẩn bị những giấy tờ nào cho từng người.'],
    renewSend: ['Chuẩn bị bàn giao hồ sơ gia hạn', 'Đối chiếu danh sách trong email, xác nhận cách gửi và thời điểm gửi từng giấy tờ.'],
    exitSend: ['Sắp xếp bàn giao hồ sơ', 'Xác nhận biểu mẫu cần ký, nơi giao hộ chiếu và cách nhận lại.'],
    renewTrack: ['Kiểm tra tiến độ gia hạn', 'Xem email để biết có cần bổ sung giấy tờ hay đã có hướng dẫn đến nhận kết quả.'],
    exitTrack: ['Rà soát giấy tờ trước chuyến đi', 'Kiểm tra hộ chiếu và đối chiếu thời hạn visa với Global Mobility trước khi chốt chuyến đi.']
  }
};
const timelineOptions = {renew: ['photo','address','clinic'], exit: ['flight','address','photo']};

const plannerReplies = {
  vi: {
    customGoal: 'Kế hoạch theo ghi chú', photoGoal: 'Chuẩn bị ảnh hồ sơ',
    photoCamera: 'Mở công cụ chụp ảnh hồ sơ', photoMap: 'Tìm tiệm chụp ảnh trên Google Maps',
    photoSteps: ['Kiểm tra kích thước ảnh, yêu cầu về nền và định dạng tệp với nơi nhận hồ sơ.', 'Chọn tiệm chụp ảnh hoặc dùng camera trên trang nếu có chế độ phù hợp với giấy tờ của bạn.', 'Kiểm tra ảnh và chuẩn bị bản in hoặc tệp ảnh theo yêu cầu trước khi nộp.'],
    noGuidePlan: 'AI hiện chưa thể lập kế hoạch cho ghi chú này. Bạn có thể thử lại hoặc hỏi Global Mobility.',
    guideDraft: 'AI chưa khả dụng trong bản xem trước này. Đây là bản nháp dựa trên hướng dẫn của Global Mobility.', thinking: 'Đang lập kế hoạch theo hướng dẫn và các lựa chọn của bạn…', complete: 'Nguồn tham khảo', aiError: 'AI tạm thời chưa sẵn sàng. Bạn có thể dùng bản nháp theo hướng dẫn của Global Mobility hoặc thử lại sau.', title: 'Với tình huống của bạn', fromGuides: 'Theo hướng dẫn của Global Mobility', onDevice: 'AI trên thiết bị · Theo hướng dẫn của Global Mobility', source: 'Xem câu trả lời của Global Mobility',
    follow: 'Bạn muốn chỉnh gì trong kế hoạch?', send: 'Cập nhật kế hoạch', contact: 'Hỏi Global Mobility',
    noMatch: 'Hướng dẫn hiện có chưa trả lời cụ thể câu này. Bạn có thể hỏi Global Mobility về trường hợp của mình.',
    choose: 'Bạn đang gia hạn giấy tờ hay kết thúc công việc để rời Việt Nam?',
    noDate: { exit: 'Bạn dự định bay ngày nào? Thêm ngày bay để đối chiếu với lịch xuất cảnh.', renew: 'Giấy tờ nào sắp hết hạn? Nếu là giấy phép lao động, chọn mốc hết hạn để xem khi nào nên chuẩn bị.' },
    countdown: (kind, date, days) => days < 0 ? `${kind} là ${date}, đã qua ${-days} ngày.` : days === 0 ? `${kind} là hôm nay (${date}).` : `${kind} là ${date}, còn ${days} ngày.`,
    past: 'Nếu kế hoạch đã thay đổi, cập nhật ngày để xem bước tiếp theo.',
    target: { renew: 'Đối chiếu ngày này với hạn gửi hồ sơ trong email của Global Mobility.', exit: 'Báo ngày dự kiến cho Global Mobility trước khi chốt hành trình.' },
    renewalTravel: 'Báo ngày bay cho Global Mobility trước khi nộp hồ sơ. Nếu visa hoặc TRC đang được xử lý, hãy hoãn chuyến đi.',
    addFlight: 'Nhập ngày bay vào lịch xuất cảnh để kiểm tra hành trình.',
    family: { unknown: 'Bạn chuẩn bị hồ sơ cho riêng mình hay có người phụ thuộc đi cùng?', no: 'Bạn đi một mình. Hãy bắt đầu với hộ chiếu và giấy tờ cư trú của bạn.', yes: 'Chuẩn bị riêng hộ chiếu và giấy tờ cư trú cho từng người phụ thuộc.' },
    spouse: 'Với vợ hoặc chồng, chuẩn bị giấy đăng ký kết hôn.', child: 'Với con, chuẩn bị giấy khai sinh hoặc giấy tờ nhận con nuôi.',
    updated: 'Đã cập nhật kế hoạch theo thông tin bạn chọn.'
  },
  en: {
    customGoal: 'Plan from your notes', photoGoal: 'Prepare your application photo',
    photoCamera: 'Open the application photo tool', photoMap: 'Find a photo studio on Google Maps',
    photoSteps: ['Check the required size, background and file format with the office receiving your application.', 'Choose a photo studio, or use the website camera if it offers the right setting for your document.', 'Check the finished photo and prepare the requested print or digital file before submitting.'],
    noGuidePlan: 'AI could not create a plan for these notes. Try again or ask Global Mobility.',
    guideDraft: 'AI is unavailable in this preview. This draft uses the Global Mobility guides.', thinking: 'Building your plan from the guides…', complete: 'Reference guides', aiError: 'AI is temporarily unavailable. You can use this draft from the Global Mobility guides or try again later.', title: 'For your situation', fromGuides: 'From the Global Mobility guides', onDevice: 'On-device AI · Based on the Global Mobility guides', source: 'Read the Global Mobility answer',
    follow: 'What has changed in your plan?', send: 'Update plan', contact: 'Ask Global Mobility',
    noMatch: 'The guides do not answer that specific question. You can ask Global Mobility about your case.',
    choose: 'Are you renewing your documents or leaving Vietnam at the end of your employment?',
    noDate: { exit: 'When are you planning to fly? Add a flight date to check it against your departure timeline.', renew: 'Which document is due first? If it is your work permit, choose its expiry date to see when to prepare.' },
    countdown: (kind, date, days) => {
      const count = Math.abs(days);
      const span = count + (count === 1 ? ' day' : ' days');
      return days < 0 ? `${kind} was ${date}, ${span} ago.` : days === 0 ? `${kind} is today (${date}).` : `${kind} is ${date}, in ${span}.`;
    },
    past: 'If your plans have changed, update the date for your next step.',
    target: { renew: 'Check this against the document deadline in your Global Mobility email.', exit: 'Share this date with Global Mobility before you confirm travel.' },
    renewalTravel: 'Tell Global Mobility your flight date before submitting documents. If your visa or TRC is being processed, pause travel.',
    addFlight: 'Enter your planned flight in the departure calendar to check your itinerary.',
    family: { unknown: 'Are you preparing documents for yourself or for dependants too?', no: 'You’re going on your own. Start with your passport and current residence documents.', yes: 'Gather a separate passport and residence document for each dependant.' },
    spouse: 'For your spouse, prepare your marriage certificate.', child: 'For a child, prepare their birth or adoption certificate.',
    updated: 'Plan updated with your selections.'
  }
};

const faqEntries = [
  {
    id: 1, topic: 'faqTopicCosts',
    en: ['Will I have to repay relocation support if I resign during my contract?', 'If you voluntarily resign within the <strong>first 75% of your employment term</strong>, RMIT deducts a pro-rata amount for the months remaining from your final salary. <em>Work permit, visa and temporary residence card application costs are excluded.</em> If you resign after completing 75% of the term, or RMIT Vietnam terminates your contract (including unsuccessful probation), <strong>no repayment is required</strong>.'],
    vi: ['Tôi có phải hoàn trả khoản hỗ trợ chuyển đến Việt Nam nếu nghỉ việc giữa hợp đồng không?', 'Nếu bạn tự nguyện nghỉ việc trong <strong>75% đầu của thời hạn làm việc</strong>, RMIT khấu trừ từ lương cuối kỳ khoản hỗ trợ tính theo tỷ lệ số tháng còn lại. <em>Khoản hoàn trả không bao gồm phí hồ sơ giấy phép lao động, visa và thẻ tạm trú.</em> Nếu bạn nghỉ sau khi đã hoàn thành 75% thời hạn, hoặc RMIT Vietnam chấm dứt hợp đồng (kể cả do không đạt thử việc), bạn <strong>không phải hoàn trả</strong>.']
  },
  {
    id: 2, topic: 'faqTopicEligibility',
    en: ['How long do I have to work to qualify for a repatriation flight?', 'If you resign, you must have completed <strong>at least 12 months of your contract</strong>. If RMIT Vietnam terminates your contract, <em>including for unsuccessful probation</em>, you remain eligible for repatriation assistance.'],
    vi: ['Tôi cần làm việc bao lâu để được hỗ trợ vé hồi hương?', 'Nếu tự nguyện nghỉ việc, bạn phải hoàn thành <strong>ít nhất 12 tháng của hợp đồng</strong>. Nếu RMIT Vietnam chấm dứt hợp đồng, <em>kể cả do không đạt thử việc</em>, bạn vẫn đủ điều kiện nhận hỗ trợ hồi hương.']
  },
  {
    id: 3, topic: 'faqTopicEligibility',
    en: ['Can I choose a destination other than my home country?', 'Your destination must be <strong>your home country based on nationality</strong>. <em>If you hold multiple nationalities</em>, RMIT uses the one on your RMIT-sponsored work permit application in Vietnam.'],
    vi: ['Tôi có thể chọn bay đến một quốc gia khác không?', 'Điểm đến phải là <strong>quốc gia theo quốc tịch của bạn</strong>. <em>Nếu có nhiều quốc tịch</em>, RMIT căn cứ vào quốc tịch đã dùng để xin giấy phép lao động tại Việt Nam do RMIT bảo lãnh.']
  },
  {
    id: 4, topic: 'faqTopicEligibility',
    en: ['Which family members qualify? Is there a limit on the number of children?', 'Your <strong>legally married spouse</strong> qualifies if you are named on the <em>marriage certificate</em>. <strong>Biological or legally adopted children</strong> qualify if you are named on the <em>birth or adoption certificate</em>. There is <strong>no numerical limit</strong> on eligible direct dependants. Children from your spouse’s previous relationship qualify only if they meet the same criteria.'],
    vi: ['Thành viên nào trong gia đình được hỗ trợ? Có giới hạn số con không?', '<strong>Vợ hoặc chồng hợp pháp</strong> đủ điều kiện nếu tên bạn có trên <em>giấy đăng ký kết hôn</em>. <strong>Con ruột hoặc con nuôi hợp pháp</strong> đủ điều kiện nếu tên bạn có trên <em>giấy khai sinh hoặc giấy tờ nhận con nuôi</em>. <strong>Không giới hạn số người phụ thuộc</strong> trực tiếp đủ điều kiện. Con riêng của vợ hoặc chồng cần đáp ứng cùng các tiêu chí này.']
  },
  {
    id: 5, topic: 'faqTopicCosts',
    en: ['Can I take cash if a dependant does not need their flight?', 'The flight benefit <strong>cannot be converted to cash</strong>.'],
    vi: ['Tôi có thể nhận tiền thay vé nếu người phụ thuộc không bay không?', 'Quyền lợi vé máy bay <strong>không được quy đổi thành tiền mặt</strong>.']
  },
  {
    id: 6, topic: 'faqTopicCosts',
    en: ['Is the airfare capped? What costs are covered?', 'There is <strong>no airfare cap for eligible economy tickets</strong>. Airport transfers, shipping, pets, excess baggage, household goods and private travel costs <em>are excluded</em>. Book through the <strong>RMIT Travel Management Company</strong> in line with the Travel and Business Expenses policies.'],
    vi: ['Vé có mức trần không? Quyền lợi bao gồm những chi phí nào?', '<strong>Vé phổ thông đủ điều kiện không có mức trần</strong>. Quyền lợi <em>không bao gồm</em> chi phí đi từ nhà đến sân bay, vận chuyển đồ đạc, thú cưng, hành lý quá cước hoặc chi phí đi lại cá nhân. Vé cần được đặt qua <strong>công ty quản lý công tác của RMIT</strong> theo chính sách về đi lại và chi phí công tác.']
  },
  {
    id: 7, topic: 'faqTopicEligibility',
    en: ['Can Global Mobility book the same flight for parents, a de facto partner or friends?', 'The booking benefit covers <strong>the employee, their legal spouse and their biological or legally adopted children</strong>. It does not extend to <em>parents, de facto partners or friends</em>.'],
    vi: ['Global Mobility có thể đặt cùng chuyến cho cha mẹ, bạn đời chưa đăng ký kết hôn hoặc bạn bè không?', 'Quyền lợi đặt vé áp dụng cho <strong>nhân viên, vợ hoặc chồng hợp pháp, con ruột và con nuôi hợp pháp</strong>. <em>Cha mẹ, bạn đời chưa đăng ký kết hôn và bạn bè</em> không thuộc diện hỗ trợ.']
  },
  {
    id: 8, topic: 'faqTopicDeparture',
    en: ['How do I request a repatriation flight?', 'Submit a <strong>Service Connect / People Support ticket</strong> as soon as you submit your resignation in Workday or your line manager confirms that your contract will not be renewed. <em>Contact Global Mobility directly for urgent support.</em>'],
    vi: ['Tôi đăng ký hỗ trợ vé hồi hương như thế nào?', 'Gửi yêu cầu qua <strong>Service Connect / People Support</strong> ngay sau khi nộp đơn nghỉ việc trên Workday hoặc khi quản lý trực tiếp xác nhận hợp đồng sẽ không được gia hạn. <em>Nếu cần hỗ trợ gấp, liên hệ trực tiếp Global Mobility.</em>'],
    workflow: 'https://www.rmit.edu.vn/assets/vn/en/scp/benefits-salary/benefits/workflow-repatriation-flight.pdf'
  },
  {
    id: 9, topic: 'faqTopicDeparture',
    en: ['What if my exit visa expires before my flight?', 'Choose a flight <strong>before your exit visa expires</strong> and <strong>no later than 15 days after your last day of employment</strong>. <em>The FAQ rules out extending the visa to fit a later flight.</em>'],
    vi: ['Nếu visa xuất cảnh hết hạn trước chuyến bay thì sao?', 'Bạn cần bay <strong>trước ngày visa xuất cảnh hết hạn</strong> và <strong>muộn nhất 15 ngày sau ngày làm việc cuối cùng</strong>. <em>Theo tài liệu FAQ, visa xuất cảnh không được gia hạn để phù hợp với chuyến bay muộn hơn.</em>']
  },
  {
    id: 10, topic: 'faqTopicCosts',
    en: ['Is the flight benefit taxable? Will RMIT cover my tax?', 'The repatriation flight is a <strong>taxable benefit</strong>. Under the Guidelines on Relocation Assistance, <strong>the employee is responsible</strong> for any personal income tax on it. RMIT Vietnam does not cover that amount.'],
    vi: ['Quyền lợi vé hồi hương có chịu thuế không? Ai trả khoản thuế đó?', 'Vé hồi hương là <strong>quyền lợi chịu thuế</strong>. Theo hướng dẫn hỗ trợ di chuyển, <strong>nhân viên tự chịu thuế thu nhập cá nhân</strong> phát sinh từ quyền lợi này. RMIT Vietnam không chi trả khoản thuế đó.']
  },
  {
    id: 11, topic: 'faqTopicCosts',
    en: ['How does the 1 January 2025 transition affect flights I booked myself?', 'For the transition described in the FAQ, staff whose last day fell <strong>before 1 January 2025</strong> were ineligible for reimbursement. Staff whose last day fell <strong>on or after that date</strong> were eligible for airfare reimbursement in their final payment under the Travel Policy and Business Expense Policy. <em>For a new booking, confirm the process with Global Mobility before paying.</em>'],
    vi: ['Mốc chuyển tiếp ngày 01/01/2025 áp dụng thế nào với vé tự đặt?', 'Theo FAQ về giai đoạn chuyển tiếp, nhân viên có ngày làm việc cuối <strong>trước 01/01/2025</strong> không đủ điều kiện hoàn tiền. Nếu ngày làm việc cuối <strong>từ 01/01/2025 trở đi</strong>, chi phí vé đủ điều kiện được hoàn trong đợt thanh toán cuối theo chính sách đi lại và chi phí công tác. <em>Với vé mới, hãy xác nhận quy trình với Global Mobility trước khi thanh toán.</em>']
  },
  {
    id: 12, topic: 'faqTopicRenewal',
    en: ['When should I start renewing my documents?', 'Start <strong>before your documents expire</strong>. Check the expiry dates on your work permit, visa or temporary residence card and passport. Follow the deadlines in your email from Global Mobility and tell the team about any upcoming travel.'],
    vi: ['Khi nào tôi nên bắt đầu gia hạn giấy tờ?', 'Bắt đầu <strong>trước khi giấy tờ hết hạn</strong>. Kiểm tra ngày hết hạn trên giấy phép lao động, visa hoặc thẻ tạm trú và hộ chiếu. Theo dõi thời hạn trong email từ Global Mobility và báo cho nhóm nếu bạn sắp đi lại.']
  },
  {
    id: 13, topic: 'faqTopicRenewal',
    en: ['Can I travel while my visa or TRC is being processed?', '<strong>Pause travel</strong> while your visa or temporary residence card is being processed. If you have a trip coming up, check the dates with Global Mobility <em>before handing over your passport</em>.'],
    vi: ['Tôi có thể đi lại khi đang xử lý visa hoặc thẻ tạm trú không?', '<strong>Tạm dừng đi lại</strong> trong thời gian xử lý visa hoặc thẻ tạm trú. Nếu sắp có chuyến đi, hãy thống nhất lịch với Global Mobility <em>trước khi giao hộ chiếu</em>.']
  }
];

const ui = {
  vi: {
    skip: 'Bỏ qua điều hướng', navDashboard: 'Bảng theo dõi', navDiscover: 'Khám phá', navForum: 'Hỏi đáp', navStatus: 'Tra cứu',
    discoverIntro: 'Chọn hướng dẫn để xem các bước, giấy tờ cần chuẩn bị và các mốc trên lịch.',
    dashboardTopics: 'Chọn thủ tục', dashboardDataSettings: 'Dữ liệu đã lưu', dashboardDataBack: 'Về bảng theo dõi',
    dashboardDataScope: 'Trình duyệt này lưu kế hoạch, lịch và tiến độ giấy tờ của cả hai thủ tục. Bản nháp và các đoạn bạn đánh dấu cũng được lưu tại đây. Global Mobility quản lý riêng các yêu cầu tư vấn đã gửi.',
    dashboardSaveProgress: 'Lưu tiến độ', dashboardProgressSaved: 'Đã lưu tiến độ giấy tờ và các ngày trên lịch của thủ tục này trong trình duyệt.',
    dashboardSaveFailed: 'Chưa lưu được tiến độ. Kiểm tra quyền lưu trữ của trình duyệt rồi thử lại.',
    dashboardDelete: 'Xóa dữ liệu đã lưu…', dashboardDeleteTitle: 'Xóa dữ liệu của cả hai thủ tục?',
    dashboardDeleteWarning: 'Mọi kế hoạch, bản nháp, sự kiện và ngày trên lịch, tiến độ giấy tờ và đoạn đã đánh dấu trong trình duyệt này sẽ bị xóa vĩnh viễn. Global Mobility quản lý riêng các yêu cầu tư vấn đã gửi.',
    dashboardKeep: 'Giữ dữ liệu', dashboardConfirmDelete: 'Xóa vĩnh viễn',
    dashboardDeleted: 'Đã xóa dữ liệu đã lưu của cả hai thủ tục.', dashboardDeleteFailed: 'Chưa xóa hết dữ liệu. Kiểm tra quyền lưu trữ của trình duyệt rồi thử lại.',
    dashboardIntro: 'Theo dõi tiến độ chuẩn bị, các mốc sắp tới và kế hoạch đã lưu trên trình duyệt này.',
    dashboardProgress: 'Giấy tờ cần chuẩn bị', dashboardDates: 'Mốc gần nhất', dashboardPlan: 'Kế hoạch đã lưu',
    dashboardNoDates: 'Chưa có mốc sắp tới.',
    dashboardMoreDates: n => `Xem thêm ${n} mốc`, dashboardRenewDates: 'Lịch gia hạn', dashboardExitDates: 'Lịch xuất cảnh',
    dashboardStartPlan: 'Tạo kế hoạch', dashboardNoPlan: 'Bạn có thể tạo và lưu kế hoạch từ Plan with AI.', dashboardOpenPlan: 'Mở kế hoạch đã lưu',
    tlOwn: 'Việc riêng của bạn', tlAdd: 'Thêm việc', tlRemove: 'Xóa việc', tlStart: 'Ngày bắt đầu chuẩn bị', tlExtra: 'Bạn muốn chuẩn bị thêm gì?', tlTitle: 'Lịch trình của bạn', tlNote: 'Bạn có thể đổi ngày nhắc và đánh dấu từng việc đã xong. Hạn nộp hồ sơ theo email của Global Mobility.', tlCalendar: 'Thêm vào lịch (.ics)', tlExcel: 'Tải Excel (.xlsx)', tlDate: 'Ngày nhắc', tlTask: 'Việc cần làm', tlDetails: 'Hướng dẫn', tlStatus: 'Trạng thái', tlDone: 'Đã xong', tlPending: 'Chưa xong', tlProgress: (n,m) => `${n}/${m} việc đã xong`, tlAi: 'Gợi ý từ AI', tlWorking: 'AI đang điều chỉnh hướng dẫn theo lịch trình…', tlBasis: 'Hướng dẫn theo tài liệu Global Mobility.', tlOpenSaved: 'Xem trên bảng theo dõi', tlUntil: 'Mốc đã chọn', tlOld: 'Kế hoạch đã lưu', planDateTrc: 'Hạn thẻ tạm trú',
    planTitle: 'Lên kế hoạch cùng RMIT', planAiTitle: 'Kế hoạch dành cho bạn', planAiRetry: 'Thử lại',
    planQuestion: 'Bạn muốn lên kế hoạch cho việc gì?',
    planPlaceholder: 'Ví dụ: Mình đang gia hạn thẻ tạm trú và tháng tới có chuyến công tác.',
    planDates: 'Ngày dự kiến', planTargetDate: 'Mốc cần nhớ (nếu có)',
    planDateKind: 'Ngày này là mốc nào?', planDateTarget: 'Ngày dự kiến', planDateFlight: 'Ngày bay',
    planDatePermit: 'Hạn giấy phép lao động', planDateLastDay: 'Ngày làm việc cuối', planDateVisa: 'Hạn visa xuất cảnh',
    planSpouse: 'Vợ hoặc chồng', planChildren: 'Con', planFamilyLabel: 'Bạn chuẩn bị giấy tờ cho ai?',
    planFamilyMembers: 'Bạn muốn thêm ai vào kế hoạch?', planSpouseProof: 'Giấy đăng ký kết hôn nếu được yêu cầu.',
    planChildProof: 'Giấy khai sinh hoặc giấy tờ nhận con nuôi của từng bé nếu được yêu cầu.',
    planFamilyDocs: 'Kiểm tra hộ chiếu và visa hoặc thẻ tạm trú hiện tại của từng người.',
    planFamilyGuide: 'Xem hướng dẫn giấy tờ gia đình', planFlightFamilyFaq: 'Ai được hỗ trợ vé hồi hương?',
    planExtraLabels: {photo:'Ảnh hồ sơ', address:'Khai báo tạm trú', clinic:'Khám sức khỏe', flight:'Vé hồi hương'},
    planFamilyUnknown: 'Chưa rõ', planFamilyNo: 'Chỉ mình tôi', planFamilyYes: 'Tôi và gia đình',
    planPreviewNote: 'Chọn các mốc thời gian và giấy tờ cần chuẩn bị cho bạn và gia đình.', planSubmit: 'Xem kế hoạch của tôi',
    planStepsLabel: 'Các bước tạo kế hoạch', planStepGoal: 'Thủ tục', planStepPeople: 'Người làm hồ sơ', planStepDates: 'Ngày và công việc',
    planChooseOne: 'Chọn một thủ tục để tiếp tục.', planBack: 'Quay lại', planToDates: 'Tiếp tục chọn ngày',
    planWhen: 'Bạn muốn bắt đầu chuẩn bị khi nào?', planOptionalTasks: 'Việc muốn thêm (nếu có)', planEditChoices: 'Sửa lựa chọn',
    planStepPosition: step => `Bước ${step}/3`,
    planTry: 'Bạn muốn chuẩn bị cho việc gì?', planExampleRenew: 'Gia hạn giấy tờ', planExampleExit: 'Chuẩn bị rời Việt Nam',
    planGoalHint: 'Chọn gia hạn giấy tờ hoặc chuẩn bị rời Việt Nam để tạo lịch trình.',
    planSupport: 'Công cụ của bạn', planFeatureRenew: 'Checklist gia hạn', planFeatureExit: 'Checklist xuất cảnh',
    planFeatureDates: 'Lịch của tôi', planFeatureSave: 'Kế hoạch đã lưu',
    planHowTitle: 'Cách sử dụng',
    planFaq: 'Câu hỏi thường gặp',
    planFaqDocumentsQuestion: 'Ai xác nhận giấy tờ cần nộp?',
    planFaqDocumentsAnswer: 'Kiểm tra email hướng dẫn từ Global Mobility.',
    planFaqSaveQuestion: 'Xem lại kế hoạch ở đâu?',
    planFaqSaveAnswer: 'Sau khi lưu, mở Bảng theo dõi trên trình duyệt này.',
    planMoreFaq: 'Xem tất cả câu hỏi',
    planResult: 'Hướng dẫn và công cụ', planChooseTopic: 'Bạn muốn lên kế hoạch cho việc nào?',
    planChooseHint: 'Chọn một quy trình để xem các bước và checklist phù hợp.',
    planOpenChecklist: 'Mở checklist', planOpenCalendar: 'Mở lịch',
    planSave: 'Lưu vào bảng theo dõi', planSaved: 'Đã lưu kế hoạch trên trình duyệt này.',
    planSaveError: 'Trình duyệt chưa lưu được kế hoạch. Bạn vẫn có thể xem các bước bên dưới.',
    homeWelcome: 'Chào mừng bạn đến với Global Mobility',
    homeTitle: 'Sẵn sàng cho bước tiếp theo?',
    homeTagline: 'Chuẩn bị hồ sơ, từng bước một.',
    lede: 'Hỗ trợ về visa, nhập cảnh và hồi hương cho nhân viên quốc tế và người phụ thuộc.',
    homeGuidesTitle: 'Bạn cần hỗ trợ gì?',
    tabRenew: 'Gia hạn giấy tờ', tabTravel: 'Xuất nhập cảnh', calendarTopic: 'Chọn lịch theo thủ tục',
    homeRenew: 'Gia hạn giấy tờ', homeRenewDetails: 'Giấy phép lao động · Visa · Thẻ tạm trú',
    homeDeparture: 'Chuẩn bị rời Việt Nam', homeDepartureDetails: 'Visa xuất cảnh · Vé hồi hương',
    homeOverviewTitle: 'RMIT Global Mobility hỗ trợ gì?',
    homeOverviewRole: 'Global Mobility hỗ trợ nhân viên quốc tế của RMIT Vietnam và người phụ thuộc chuẩn bị giấy phép lao động, visa và thẻ tạm trú. Khi bạn rời Việt Nam, nhóm hỗ trợ thủ tục xuất cảnh và sắp xếp vé hồi hương nếu bạn đủ điều kiện.',
    homeOverviewUse: 'Dùng cẩm nang này để biết cần làm gì ở từng bước, chuẩn bị đúng giấy tờ và lưu các mốc quan trọng trên lịch.',
    homeJourneysTitle: 'Gia hạn và xuất cảnh từng bước',
    homePreparationTitle: 'Trước khi bắt đầu',
    homeDatesTitle: 'Kiểm tra các mốc quan trọng',
    homeDatesBody: 'Ghi lại ngày giấy tờ hết hạn, lịch đi lại sắp tới và ngày làm việc cuối cùng nếu bạn chuẩn bị rời Việt Nam.',
    homeDocumentsTitle: 'Xem giấy tờ cần chuẩn bị',
    homeDocumentsBody: 'Mỗi hướng dẫn có checklist riêng. Nếu làm hồ sơ cho người phụ thuộc, hỏi Global Mobility về giấy tờ cần thêm.',
    homePreparationGuides: 'Xem các hướng dẫn',
    homeConsultTitle: 'Trao đổi nếu có vướng mắc',
    homeConsultBody: 'Khi gửi yêu cầu tư vấn, ghi rõ bạn đang ở bước nào và có hạn nào sắp tới để nhóm hiểu tình huống của bạn.',
    homeFaqTitle: 'Câu hỏi thường gặp',
    homeFaqPrompt: 'Bạn đang tìm câu trả lời hoặc cần thêm thông tin?',
    homeFaqIntro: 'Xem mục Câu hỏi thường gặp để tìm hiểu về thủ tục gia hạn giấy phép lao động, visa hoặc thẻ tạm trú, các lưu ý khi đi lại trong thời gian xử lý hồ sơ và chính sách hỗ trợ vé hồi hương cho bạn và người phụ thuộc.',
    homeFaqAll: 'Xem câu hỏi thường gặp',
    guideStartDocuments: 'Chuẩn bị giấy tờ',
    guideStartDates: 'Nhập mốc thời gian',
    guideSteps: 'Xem quy trình 4 bước',
    guideStepIndex: 'Các bước thực hiện',
    guideStepNumber: step => `Bước ${step}`,
    guideVideoPlaceholder: 'Video cho bước này sẽ được cập nhật.',
    guideOpenRenewal: 'Xem hướng dẫn gia hạn giấy tờ',
    guideOpenDeparture: 'Xem hướng dẫn rời Việt Nam',
    guideRemindersTitle: 'Điều cần lưu ý',
    guideEmployee: 'Nhân viên',
    guideGlobalMobility: 'Global Mobility',
    guideEmployeeAndGlobalMobility: 'Nhân viên và Global Mobility',
    openFilm: 'Xem hoạt hình tổng quan',
    faqTitle: 'Câu hỏi thường gặp', faqIntro: 'Giải đáp về gia hạn giấy tờ, xuất cảnh và hỗ trợ hồi hương cho nhân viên RMIT Việt Nam.',
    faqTopicSelect: 'Chọn chủ đề', faqQuestionSelect: 'Chọn câu hỏi',
    faqTopicStep: 'Bước 1 · Chọn chủ đề bên dưới', faqQuestionStep: 'Bước 2 · Chọn câu hỏi bên dưới',
    faqTopicRenewal: 'Gia hạn giấy tờ và đi lại', faqTopicDeparture: 'Visa xuất cảnh và đăng ký vé hồi hương',
    faqTopicEligibility: 'Điều kiện hỗ trợ và người phụ thuộc', faqTopicCosts: 'Chi phí, hoàn tiền và thuế',
    faqViewDashboard: 'Xem trong Bảng theo dõi', faqHighlightsTitle: 'Đoạn quan trọng',
    faqImportantTitle: 'Câu hỏi đã lưu', faqBrowse: 'Mở Hỏi đáp', faqRemove: 'Bỏ đánh dấu',
    faqHighlightsEmpty: 'Bạn chưa đánh dấu đoạn nào.',
    faqMarkImportant: 'Đánh dấu quan trọng', faqDeleteHighlight: 'Bỏ đánh dấu',
    faqHighlightSaved: 'Đã lưu đoạn này vào Bảng theo dõi.', faqHighlightRemoved: 'Đã bỏ đánh dấu và gỡ đoạn này khỏi Bảng theo dõi.',
    faqSaveError: 'Trình duyệt chưa lưu được thay đổi. Hãy cho phép trang web lưu dữ liệu rồi thử lại.',
    faqExplore: 'Câu hỏi gợi ý', faqRelated: 'Câu hỏi cùng chủ đề',
    faqSuggest: 'Đề xuất câu hỏi', faqSuggestClose: 'Đóng phần đề xuất câu hỏi',
    faqSuggestLabel: 'Bạn muốn mục Hỏi đáp giải đáp câu hỏi nào?',
    faqSuggestHint: 'Câu hỏi của bạn sẽ được gửi đến', faqSend: 'Gửi đề xuất',
    faqSuggestRequired: 'Hãy viết câu hỏi của bạn.', faqSuggestPunctuation: 'Thêm dấu hỏi (?) ở cuối câu rồi gửi nhé.',
    faqSending: 'Đang gửi…', faqSent: 'Đã gửi đề xuất của bạn. Cảm ơn bạn!',
    onlineServiceClosed: 'Dịch vụ gửi và tra cứu yêu cầu trực tuyến hiện chưa mở trên trang này.',
    faqSendError: 'Chưa gửi được đề xuất. Câu hỏi vẫn ở đây để bạn thử lại.',
    faqSendLimited: 'Đang có nhiều đề xuất. Bạn thử gửi lại sau ít phút nhé.',
    workflow: 'Quy trình đăng ký chuyến bay hồi hương (cần đăng nhập RMIT) ↗', footer: 'Cẩm nang dành cho nhân viên quốc tế · RMIT Vietnam',
    contactTitle: 'Liên hệ', contactIntro: 'Cần hỗ trợ về giấy phép lao động, visa hoặc chuyến bay hồi hương?',
    contactStaff: 'Trả lời email hướng dẫn của Global Mobility nếu bạn có câu hỏi về hồ sơ. Để yêu cầu hỗ trợ hồi hương, gửi yêu cầu qua Service Connect / People Support.',
    contactRmit: 'Liên hệ',
    contactHome: 'Trang chủ', mobilityContactTitle: 'Liên hệ Global Mobility',
    mobilityContactIntro: 'Hỗ trợ nhân viên RMIT Vietnam về gia hạn giấy tờ, visa xuất cảnh và chuyến bay hồi hương.',
    mobilitySaigon: 'Cơ sở Nam Sài Gòn', mobilityHanoi: 'Cơ sở Hà Nội',
    mobilitySaigonAddress: mapAddress('saigonCampus', 'vi'),
    mobilityHanoiAddress: mapAddress('hanoiCampus', 'vi'),
    mobilityHours: 'Giờ làm việc của Global Experience', globalExperienceHours: 'Thứ Hai đến thứ Sáu (9:00–17:00)',
    contactDetailsHeading: 'Thông tin liên hệ',
    globalExperienceOffice: 'Văn phòng Global Experience', consultationDemoRecipient: 'Email nhận yêu cầu demo',
    mobilitySaigonSwitchboard: 'Tổng đài Nam Sài Gòn', mobilityHanoiSwitchboard: 'Tổng đài Hà Nội',
    overseasAssistanceTitle: 'Hỗ trợ khẩn cấp khi công tác ở nước ngoài', overseasAssistanceLine: 'International SOS (24/7)',
    overseasAssistanceScope: '— hỗ trợ y tế và an ninh khi công tác quốc tế theo sắp xếp của RMIT.',
    consultationDirectIntro: 'Gửi yêu cầu tới hộp thư demo và nhận email xác nhận gửi.',
    consultationSend: 'Gửi yêu cầu', consultationSending: 'Đang tiếp nhận yêu cầu…',
    consultationEmailUnavailable: 'Chưa gửi được yêu cầu vì dịch vụ email đang tạm ngưng. Vui lòng thử lại sau.',
    consultationTrack: 'Tra cứu trạng thái', consultationTrackTitle: 'Tra cứu yêu cầu tư vấn',
    consultationTrackIntro: 'Nhập mã yêu cầu và email bạn đã dùng để kiểm tra quá trình gửi trong bản demo.',
    consultationReceived: 'Đã tiếp nhận yêu cầu', consultationReceivedNote: 'Email đang được xử lý. Giữ mã này để kiểm tra quá trình gửi.',
    consultationInboxNote: 'Vui lòng kiểm tra hộp thư đến để xem email xác nhận. Nếu chưa thấy, hãy kiểm tra thư rác.',
    consultationReference: 'Mã yêu cầu', consultationCheck: 'Kiểm tra',
    consultationReferenceHint: 'Mã bắt đầu bằng GM- và nằm trong thông báo tiếp nhận yêu cầu.',
    consultationChecking: 'Đang tra cứu…', consultationTrackResult: 'Trạng thái gửi yêu cầu',
    consultationToTeam: 'Email yêu cầu demo', consultationReceipt: 'Email xác nhận cho bạn',
    consultationStagePending: 'Đang chờ gửi', consultationStageAccepted: 'Dịch vụ email đã tiếp nhận',
    consultationStageFailed: 'Gửi không thành công', consultationStageBlocked: 'Chưa gửi do email tới nhóm gặp lỗi',
    consultationInvalid: 'Kiểm tra lại thông tin đã nhập.', consultationNotFound: 'Không tìm thấy yêu cầu khớp với mã và email này.',
    consultationRateLimited: 'Bạn vừa gửi nhiều yêu cầu. Thử lại sau ít phút.',
    consultationServerError: 'Chưa kết nối được. Vui lòng thử lại.',
    consultationShortcut: 'Đặt lịch tư vấn', consultationClose: 'Đóng form tư vấn',
    consultationTitle: 'Yêu cầu tư vấn',
    consultationName: 'Họ và tên', consultationEmail: 'Email công việc', consultationTopic: 'Nội dung tư vấn',
    consultationDate: 'Ngày mong muốn (không bắt buộc)',
    consultationDetails: 'Mô tả vấn đề', consultationDetailsHint: 'Cho biết bạn đang vướng ở bước nào và có hạn nào sắp tới.',
    consultationImage: 'Đính kèm ảnh (không bắt buộc)',
    consultationImageHint: 'Một ảnh JPG, PNG hoặc WebP, tối đa 3 MB. Hãy che thông tin cá nhân trong ảnh.',
    consultationImageInvalid: 'Chọn một ảnh JPG, PNG hoặc WebP hợp lệ, tối đa 3 MB.',
    consultationRemoveImage: 'Gỡ ảnh',
    contactRenew: 'Gia hạn giấy phép lao động, visa hoặc TRC',
    contactRepatriation: 'Visa xuất cảnh hoặc chuyến bay hồi hương',
    filmHeading: 'Hành trình cùng Global Mobility', replay: 'Phát lại',
    play: 'Phát', pause: 'Tạm dừng', mute: 'Tắt tiếng', unmute: 'Bật tiếng',
    close: 'Đóng hoạt hình', seek: 'Vị trí phát', art: 'Hai chú mèo Global Mobility đeo huy hiệu đỏ cúi chào',
    nav: 'Điều hướng chính', guideNav: 'Hướng dẫn thủ tục', languages: 'Ngôn ngữ',
    checklist: 'Checklist giấy tờ',
    docs: 'Đánh dấu từng giấy tờ khi bạn đã chuẩn bị xong.',
    timing: 'Thời gian xử lý',
    photoToolsIntro: 'Chọn loại ảnh để mở camera với đúng kích thước. Chế độ ảnh hộ chiếu áp dụng cho hộ chiếu Việt Nam.',
    photoPlanTiming: 'Bạn nên chụp khoảng một tuần trước ngày gửi hồ sơ để kịp chụp lại hoặc in ảnh. Nếu hạn gửi đã gần, bạn có thể chụp ngay.',
    passportPhotoTips: 'Khi xin hộ chiếu phổ thông Việt Nam trong nước, dùng ảnh 4 × 6 cm chụp trong vòng 6 tháng tính đến ngày nộp. Chọn nền trắng, nhìn thẳng, để lộ hai tai và tháo kính. Với hộ chiếu nước khác, hãy xem quy cách của cơ quan cấp hộ chiếu.',
    trcPhotoTips: 'Chuẩn bị hai ảnh mới 2 × 3 cm, nền trắng, nhìn thẳng, đầu trần, không đeo kính. Dán một ảnh vào mẫu NA8 và để rời ảnh còn lại.',
    permitPhotoTips: 'Ảnh giấy phép lao động có cỡ 4 × 6 cm, nền trắng, nhìn thẳng và tháo kính. Hỏi Global Mobility xem cần gửi tệp ảnh hay hai ảnh in.',
    photoTitle: 'Chụp ảnh hồ sơ', photoClose: 'Đóng công cụ chụp ảnh',
    photoFormatLabel: 'Loại ảnh', photoPermit: 'Giấy phép lao động (4 × 6 cm)',
    photoTrc: 'Thẻ tạm trú (2 × 3 cm)', photoStart: 'Bật camera', photoCapture: 'Chụp ảnh',
    photoPassport: 'Ảnh hộ chiếu (4 × 6 cm)',
    photoPassportNote: 'Vén tóc để thấy rõ hai vành tai. Ảnh tải về là JPG. Cổng dịch vụ công yêu cầu JPEG 2000 khi nộp trực tuyến.',
    photoPassportSource: 'Xem yêu cầu nộp trực tuyến',
    photoStageTrial: 'Thử và chỉnh', photoStageOfficial: 'Chụp thật',
    photoStageTrialGlasses: 'Bạn có thể giữ kính khi chụp thử.',
    photoStageTrialHint: 'Đặt camera ngang tầm mắt.',
    photoStageOfficialHint: 'Tháo kính và nhìn thẳng vào ống kính.',
    photoNextStage: 'Sang chụp thật', photoPrevStage: 'Quay lại cài đặt',
    photoTrialCapture: 'Chụp thử',
    photoTrialReview: 'Ảnh chụp thử',
    photoReturnToCamera: 'Quay lại camera',
    photoTrialReady: 'Khuôn mặt đã nằm trong khung.',
    photoTrialFrame: 'Đưa cả khuôn mặt vào khung.', photoTrialRetry: 'Đưa cả khuôn mặt vào khung rồi chụp thử lại.',
    photoPreview: 'Ảnh hồ sơ vừa chụp', photoRetake: 'Chụp lại', photoDownload: 'Tải ảnh JPG',
    photoPrivacy: 'Camera và các hiệu ứng chạy trên thiết bị của bạn.',
    photoOpening: 'Đang mở camera…', photoLoading: 'Đang tải tính năng canh mặt…',
    photoNoCamera: 'Thiết bị hoặc trình duyệt này không mở được camera. Bạn có thể chụp bằng ứng dụng camera rồi đối chiếu quy cách ảnh trong checklist.',
    photoDenied: 'Camera chưa được cấp quyền. Hãy cho phép dùng camera trong trình duyệt rồi thử lại.',
    photoManual: 'Chưa kiểm tra được khuôn mặt và ánh mắt. Hãy mở lại camera để thử lại.',
    photoMissing: 'Đưa mặt vào khung và hướng về camera.', photoMultiple: 'Chỉ để một người trong khung ảnh.',
    photoCloser: 'Tiến lại gần camera một chút.', photoFarther: 'Lùi ra xa camera một chút.',
    photoCenter: 'Căn mặt vào giữa khung bầu dục.', photoReady: 'Mặt và mắt đã vào đúng vị trí. Giữ tư thế khi chụp.',
    photoStraight: 'Quay mặt thẳng về phía camera và giữ đầu ngay ngắn.',
    photoCameraTooLow: 'Camera có vẻ thấp. Hãy nâng lên ngang tầm mắt.',
    photoCameraTooHigh: 'Camera có vẻ cao. Hãy hạ xuống ngang tầm mắt.',
    photoLookLens: 'Nhìn thẳng vào ống kính camera.',
    photoHolding: 'Giữ mặt và mắt ổn định trong khung.',
    photoEyesVisible: 'Mở mắt và vén tóc nếu tóc đang che mắt.',
    photoHairCovered: 'Vén tóc khỏi mắt.',
    photoHairLoading: 'Đang kiểm tra vùng tóc quanh mắt…',
    photoPassportEars: 'Vén tóc để thấy rõ cả hai tai và nhìn thẳng vào camera.',
    photoEarsLoading: 'Đang kiểm tra hai tai…',
    photoEarsUnavailable: 'Chưa kiểm tra được hai tai. Đóng cửa sổ chụp ảnh rồi mở lại để thử lại.',
    photoGlasses: 'Tháo kính rồi nhìn vào ống kính.',
    photoGlassesLoading: 'Đang tải tính năng kiểm tra kính…',
    photoGlassesUnavailable: 'Chưa kiểm tra kính tự động được. Hãy tháo kính trước khi chụp.',
    photoAdvanced: 'Cài đặt camera', photoLighting: 'Tự chỉnh sáng',
    photoAutoFrame: 'Tự căn khung',
    photoTimer: 'Hẹn giờ', photoTimerOff: '0 giây', photoTimerThree: '3 giây', photoTimerFive: '5 giây',
    photoCancelTimer: 'Hủy đếm ngược', photoTimerRetry: 'Ảnh chưa được chụp. Căn lại mặt và nhìn vào ống kính rồi thử lại.',
    photoBackground: 'Nền trắng ảo',
    photoSubmitNote: 'Hỏi Global Mobility trước khi nộp ảnh.',
    photoRoomGuide: 'Chụp trước tường trắng trơn và dọn đồ vật khỏi khung hình.',
    photoRoomDark: 'Nền có vẻ tối hoặc ngả màu. Thử chụp trước tường trắng có ánh sáng đều.',
    photoRoomUneven: 'Nền chưa đều. Dọn đồ vật khỏi khung hình và tránh bóng đổ.',
    photoRoomPlain: 'Nền có vẻ trắng và đều.',
    photoBackgroundLoading: 'Đang chuẩn bị nền trắng…',
    photoBackgroundUnavailable: 'Chưa bật được nền ảo. Bạn có thể thử lại hoặc chụp trước tường trắng.',
    photoReview: 'Chọn Tải ảnh JPG để lưu ảnh.',
    photoEditor: 'Chỉnh nhẹ & trang điểm',
    photoLiveEditorNote: 'Các mức chỉnh này sẽ áp dụng cho cả ảnh thử và ảnh chụp thật.',
    photoSmooth: 'Làm mờ mụn', photoUnderEye: 'Giảm quầng thâm', photoBrows: 'Tô nhẹ lông mày', photoFreckles: 'Làm mờ tàn nhang', photoLipColor: 'Màu môi',
    photoLipDefault: 'Màu môi gốc', photoLipRose: 'Hồng đất', photoLipCoral: 'Cam san hô', photoLipPlum: 'Tím mận', photoLipRed: 'Đỏ hồng',
    photoLipIntensity: 'Độ đậm màu son',
    photoEditError: 'Chưa áp dụng được hiệu ứng. Hãy chỉnh lại hoặc đưa các thanh về 0 rồi thử lại.',
    photoSaveError: 'Chưa tạo được file ảnh. Hãy thử chụp lại.',
    chapters: ['01 · Gia hạn', '02 · Hồi hương']
  },
  en: {
    skip: 'Skip to content', navDashboard: 'Dashboard', navDiscover: 'Discover', navForum: 'Forum', navStatus: 'Track request',
    discoverIntro: 'Choose a guide for the steps, documents and key dates.',
    dashboardTopics: 'Choose a procedure', dashboardDataSettings: 'Saved data', dashboardDataBack: 'Back to Dashboard',
    dashboardDataScope: 'This browser stores your plans, dates and checklist progress for both procedures. It also saves drafts and highlighted passages. Global Mobility keeps submitted consultation requests separately.',
    dashboardSaveProgress: 'Save progress', dashboardProgressSaved: 'Checklist progress and calendar dates for this procedure are saved in this browser.',
    dashboardSaveFailed: 'Your progress could not be saved. Check your browser’s storage permissions and try again.',
    dashboardDelete: 'Delete saved data…', dashboardDeleteTitle: 'Delete data for both procedures?',
    dashboardDeleteWarning: 'All plans, drafts, calendar events and dates, checklist progress and marked passages in this browser will be permanently deleted. Global Mobility keeps submitted consultation requests separately.',
    dashboardKeep: 'Keep my data', dashboardConfirmDelete: 'Delete permanently',
    dashboardDeleted: 'Saved data for both procedures has been deleted.', dashboardDeleteFailed: 'Some data could not be deleted. Check your browser’s storage permissions and try again.',
    dashboardIntro: 'See your document progress, upcoming dates and saved plan in this browser.',
    dashboardProgress: 'Document checklist', dashboardDates: 'Next key date', dashboardPlan: 'Saved plan',
    dashboardNoDates: 'No upcoming dates yet.',
    dashboardMoreDates: n => `Show ${n} more ${n === 1 ? 'date' : 'dates'}`, dashboardRenewDates: 'Renewal calendar', dashboardExitDates: 'Departure calendar',
    dashboardStartPlan: 'Create a plan', dashboardNoPlan: 'Create and save a plan with Plan with AI.', dashboardOpenPlan: 'Open saved plan',
    tlOwn: 'Your own task', tlAdd: 'Add task', tlRemove: 'Remove task', tlStart: 'Start preparing', tlExtra: 'What else would you like to include?', tlTitle: 'Your timeline', tlNote: 'Move a reminder or tick off a task as you go. Use your Global Mobility email for submission deadlines.', tlCalendar: 'Add to calendar (.ics)', tlExcel: 'Download Excel (.xlsx)', tlDate: 'Reminder date', tlTask: 'Task', tlDetails: 'Instructions', tlStatus: 'Status', tlDone: 'Done', tlPending: 'To do', tlProgress: (n,m) => `${n} of ${m} tasks done`, tlAi: 'AI guidance', tlWorking: 'AI is tailoring the instructions to your timeline…', tlBasis: 'Based on the Global Mobility guides.', tlOpenSaved: 'View on Dashboard', tlUntil: 'Selected milestone', tlOld: 'Saved plan', planDateTrc: 'TRC expiry',
    planTitle: 'Plan your next move', planAiTitle: 'Your personalised plan', planAiRetry: 'Try again',
    planQuestion: 'What would you like to plan?',
    planPlaceholder: 'For example, I’m renewing my TRC and have a work trip next month.',
    planDates: 'Dates', planTargetDate: 'A date to plan around (optional)',
    planDateKind: 'What is this date for?', planDateTarget: 'Target date', planDateFlight: 'Flight date',
    planDatePermit: 'Work permit expiry', planDateLastDay: 'Last working day', planDateVisa: 'Exit visa expiry',
    planSpouse: 'My spouse', planChildren: 'My children', planFamilyLabel: 'Who are you preparing documents for?',
    planFamilyMembers: 'Who would you like to include?', planSpouseProof: 'Marriage certificate, if requested.',
    planChildProof: 'Birth or adoption certificate for each child, if requested.',
    planFamilyDocs: 'Check each person’s passport and current visa or temporary residence card.',
    planFamilyGuide: 'View the family document guide', planFlightFamilyFaq: 'Who qualifies for a repatriation flight?',
    planExtraLabels: {photo:'Application photo', address:'Residence declaration', clinic:'Health check', flight:'Repatriation flight'},
    planFamilyUnknown: 'Not sure yet', planFamilyNo: 'Just me', planFamilyYes: 'Me and my family',
    planPreviewNote: 'Build a plan for you and anyone in your family who needs documents.', planSubmit: 'See my plan',
    planStepsLabel: 'Plan setup steps', planStepGoal: 'Goal', planStepPeople: 'People', planStepDates: 'Dates & tasks',
    planChooseOne: 'Choose one to continue.', planBack: 'Back', planToDates: 'Continue to dates',
    planWhen: 'When would you like to start preparing?', planOptionalTasks: 'Extra tasks (optional)', planEditChoices: 'Edit my choices',
    planStepPosition: step => `Step ${step} of 3`,
    planTry: 'What are you planning for?', planExampleRenew: 'Renew my documents', planExampleExit: 'Prepare to leave Vietnam',
    planGoalHint: 'Choose document renewal or departure above to build your timeline.',
    planSupport: 'Your planning tools', planFeatureRenew: 'Renewal checklist', planFeatureExit: 'Departure checklist',
    planFeatureDates: 'My calendar', planFeatureSave: 'Saved plan',
    planHowTitle: 'How it works',
    planFaq: 'Frequently asked questions',
    planFaqDocumentsQuestion: 'Who confirms which documents I need?',
    planFaqDocumentsAnswer: 'Check the instructions in your Global Mobility email.',
    planFaqSaveQuestion: 'Where can I find my saved plan?',
    planFaqSaveAnswer: 'Open Dashboard in this browser after saving your plan.',
    planMoreFaq: 'See all questions',
    planResult: 'Guides and tools', planChooseTopic: 'What are you planning for?',
    planChooseHint: 'Choose a process to see its steps and checklist.',
    planOpenChecklist: 'Open checklist', planOpenCalendar: 'Open calendar',
    planSave: 'Save to Dashboard', planSaved: 'Plan saved in this browser.',
    planSaveError: 'Your browser could not save the plan. You can still use the steps below.',
    homeWelcome: 'Welcome to Global Mobility',
    homeTitle: 'Ready for what’s next?',
    homeTagline: 'Prepare your documents, step by step.',
    lede: 'Visa, arrival and departure support for international staff and their dependants.',
    homeGuidesTitle: 'What do you need help with?',
    tabRenew: 'Document renewal', tabTravel: 'Exit and entry', calendarTopic: 'Calendar by topic',
    homeRenew: 'Renew my documents', homeRenewDetails: 'Work permit · Visa · Temporary residence card',
    homeDeparture: 'Prepare to leave Vietnam', homeDepartureDetails: 'Exit visa · Flight home',
    homeOverviewTitle: 'How RMIT Global Mobility helps',
    homeOverviewRole: 'Global Mobility helps international staff at RMIT Vietnam and their dependants with work permits, visas and temporary residence cards. When you leave Vietnam, the team can help with exit arrangements and book a repatriation flight if you’re eligible.',
    homeOverviewUse: 'Use this guide to see what to do at each step, prepare the right documents and keep track of key dates on your calendar.',
    homeJourneysTitle: 'Renewal and departure, step by step',
    homePreparationTitle: 'Before you get started',
    homeDatesTitle: 'Check your key dates',
    homeDatesBody: 'Note your document expiry dates, upcoming travel and your last day of work if you’re preparing to leave Vietnam.',
    homeDocumentsTitle: 'Check what documents you need',
    homeDocumentsBody: 'Each guide has a checklist. If you’re applying for dependants, ask Global Mobility which extra documents you’ll need.',
    homePreparationGuides: 'View the guides',
    homeConsultTitle: 'Ask for help if you’re stuck',
    homeConsultBody: 'When you request a consultation, tell us which step you’re on and any deadlines so we can advise you on your situation.',
    homeFaqTitle: 'Frequently Asked Questions (FAQs)',
    homeFaqPrompt: 'Looking for answers or more general information?',
    homeFaqIntro: 'Use our Frequently Asked Questions to learn about renewing your work permit, visa or temporary residence card, find out what to consider before travelling while your application is being processed, and explore the repatriation flight support available to you and your dependants.',
    homeFaqAll: 'Visit our Frequently Asked Questions',
    guideStartDocuments: 'Prepare documents',
    guideStartDates: 'Enter key dates',
    guideSteps: 'View the 4 steps',
    guideStepIndex: 'Steps to follow',
    guideStepNumber: step => `Step ${step}`,
    guideVideoPlaceholder: 'A video for this step will be added here.',
    guideOpenRenewal: 'View the document renewal guide',
    guideOpenDeparture: 'View the guide to leaving Vietnam',
    guideRemindersTitle: 'Key points to keep in mind',
    guideEmployee: 'Employee',
    guideGlobalMobility: 'Global Mobility',
    guideEmployeeAndGlobalMobility: 'Employee and Global Mobility',
    openFilm: 'Watch the overview animation',
    faqTitle: 'Frequently asked questions', faqIntro: 'Answers about document renewals, departure and repatriation support for RMIT Vietnam staff.',
    faqTopicSelect: 'Choose a topic', faqQuestionSelect: 'Choose a question',
    faqTopicStep: 'Step 1 · Choose a topic below', faqQuestionStep: 'Step 2 · Choose a question below',
    faqTopicRenewal: 'Document renewals and travel', faqTopicDeparture: 'Exit visas and requesting a flight home',
    faqTopicEligibility: 'Repatriation eligibility and dependants', faqTopicCosts: 'Costs, reimbursement and tax',
    faqViewDashboard: 'View on Dashboard', faqHighlightsTitle: 'Important passages',
    faqImportantTitle: 'Saved questions', faqBrowse: 'Browse the Forum', faqRemove: 'Unmark',
    faqHighlightsEmpty: 'No important passages saved yet.',
    faqMarkImportant: 'Mark important', faqDeleteHighlight: 'Remove mark',
    faqHighlightSaved: 'Passage saved to your Dashboard.', faqHighlightRemoved: 'Passage removed from your Dashboard.',
    faqSaveError: 'Your browser couldn’t save this change. Allow site storage and try again.',
    faqExplore: 'Suggested questions', faqRelated: 'Related questions',
    faqSuggest: 'Suggest a question', faqSuggestClose: 'Close question suggestion',
    faqSuggestLabel: 'What would you like the Forum to cover?',
    faqSuggestHint: 'Your question will be emailed to', faqSend: 'Send suggestion',
    faqSuggestRequired: 'Write your question first.', faqSuggestPunctuation: 'Add a question mark (?) at the end of your question.',
    faqSending: 'Sending…', faqSent: 'Your suggestion was sent. Thank you!',
    onlineServiceClosed: 'Online submissions and request tracking are currently unavailable on this site.',
    faqSendError: 'Your suggestion could not be sent. Your question is here so you can try again.',
    faqSendLimited: 'Several suggestions have just been sent. Try again in a few minutes.',
    workflow: 'Repatriation flight workflow (RMIT sign-in required) ↗', footer: 'Guide for international staff · RMIT Vietnam',
    contactTitle: 'Contact', contactIntro: 'Need help with your work permit, visa or repatriation flight?',
    contactStaff: 'Reply to your Global Mobility email if you have questions about your documents. To request repatriation support, submit a ticket through Service Connect / People Support.',
    contactRmit: 'Contact',
    contactHome: 'Home', mobilityContactTitle: 'Contact Global Mobility',
    mobilityContactIntro: 'Support for RMIT Vietnam staff with document renewal, exit visas and repatriation flights.',
    mobilitySaigon: 'Saigon South campus', mobilityHanoi: 'Hanoi City campus',
    mobilitySaigonAddress: mapAddress('saigonCampus', 'en'),
    mobilityHanoiAddress: mapAddress('hanoiCampus', 'en'),
    mobilityHours: 'Global Experience office hours', globalExperienceHours: 'Monday to Friday (9am–5pm)',
    contactDetailsHeading: 'Contact details',
    globalExperienceOffice: 'Global Experience Office', consultationDemoRecipient: 'Demo request inbox',
    mobilitySaigonSwitchboard: 'Saigon South switchboard', mobilityHanoiSwitchboard: 'Hanoi switchboard',
    overseasAssistanceTitle: 'Emergency assistance during overseas work travel', overseasAssistanceLine: 'International SOS (24/7)',
    overseasAssistanceScope: '— medical and security assistance during RMIT-authorised overseas work travel.',
    consultationDirectIntro: 'Send a request to the demo inbox and get an email acknowledgement.',
    consultationSend: 'Send request', consultationSending: 'Receiving your request…',
    consultationEmailUnavailable: 'The email service is temporarily unavailable. Please try sending your request again later.',
    consultationTrack: 'Check status', consultationTrackTitle: 'Check a consultation request',
    consultationTrackIntro: 'Enter your request reference and the email you used to check demo delivery progress.',
    consultationReceived: 'Request received', consultationReceivedNote: 'Your emails are being processed. Keep the reference to check delivery progress.',
    consultationInboxNote: 'Kindly check your inbox for the confirmation email. If you don’t see it, check your Junk or Spam folder.',
    consultationReference: 'Request reference', consultationCheck: 'Check status',
    consultationReferenceHint: 'The reference starts with GM- and appears in the request confirmation.',
    consultationChecking: 'Checking status…', consultationTrackResult: 'Request delivery status',
    consultationToTeam: 'Demo request email', consultationReceipt: 'Acknowledgement email to you',
    consultationStagePending: 'Waiting to send', consultationStageAccepted: 'Accepted by the email service',
    consultationStageFailed: 'Sending failed', consultationStageBlocked: 'Waiting on a failed team email',
    consultationInvalid: 'Check the details and try again.', consultationNotFound: 'No request matches this reference and email.',
    consultationRateLimited: 'You’ve sent several requests recently. Try again in a few minutes.',
    consultationServerError: 'Could not connect. Please try again.',
    consultationShortcut: 'Book a consultation', consultationClose: 'Close consultation form',
    consultationTitle: 'Request a consultation',
    consultationName: 'Full name', consultationEmail: 'Work email', consultationTopic: 'Consultation topic',
    consultationDate: 'Preferred date (optional)',
    consultationDetails: 'Describe your issue', consultationDetailsHint: 'Tell us which step you’re stuck on and any deadlines coming up.',
    consultationImage: 'Attach an image (optional)',
    consultationImageHint: 'One JPG, PNG or WebP, up to 3 MB. Cover personal information in the image.',
    consultationImageInvalid: 'Choose a valid JPG, PNG or WebP image up to 3 MB.',
    consultationRemoveImage: 'Remove image',
    contactRenew: 'Work permit, visa or TRC renewal',
    contactRepatriation: 'Exit visa or repatriation flight',
    filmHeading: 'Your journey with Global Mobility', replay: 'Restart',
    play: 'Play', pause: 'Pause', mute: 'Mute', unmute: 'Unmute',
    close: 'Close animation', seek: 'Playback position', art: 'Two Global Mobility cats in red badges bow in greeting',
    nav: 'Main navigation', guideNav: 'Procedure guides', languages: 'Language',
    checklist: 'Document checklist', docs: 'Mark each document when you have it ready.',
    photoToolsIntro: 'Choose a photo type to open the camera at the correct size. The passport setting is for Vietnamese passport photos.',
    photoPlanTiming: 'Aim to take your photo about a week before you submit your documents to allow time for a retake or prints. If your deadline is closer, take it now.',
    passportPhotoTips: 'For a Vietnamese ordinary passport application in Vietnam, use a 4 × 6 cm photo taken within six months of filing. Face the camera against a white background, show both ears and remove your glasses. For another country’s passport, check its issuing authority’s rules.',
    trcPhotoTips: 'Prepare two recent 2 × 3 cm photos with a white background. Face the camera with your head uncovered and glasses off. Attach one photo to form NA8 and leave the other loose.',
    permitPhotoTips: 'For a work permit, use a 4 × 6 cm photo with a white background. Face the camera and remove your glasses. Ask Global Mobility whether to send an image file or two prints.',
    photoTitle: 'Take an application photo', photoClose: 'Close the photo tool',
    photoFormatLabel: 'Photo type', photoPermit: 'Work permit (4 × 6 cm)',
    photoTrc: 'Temporary residence card (2 × 3 cm)', photoStart: 'Enable camera', photoCapture: 'Take photo',
    photoPassport: 'Passport photo (4 × 6 cm)',
    photoPassportNote: 'Keep both ears visible. The download is a JPG. The online application requires JPEG 2000.',
    photoPassportSource: 'View online photo requirements',
    photoStageTrial: 'Preview and adjust', photoStageOfficial: 'Take photo',
    photoStageTrialGlasses: 'You can keep your glasses on.',
    photoStageTrialHint: 'Set the camera at eye level.',
    photoStageOfficialHint: 'Remove your glasses and look at the camera lens.',
    photoNextStage: 'Continue to photo', photoPrevStage: 'Back to settings',
    photoTrialCapture: 'Take a trial photo',
    photoTrialReview: 'Trial photo',
    photoReturnToCamera: 'Back to camera',
    photoTrialReady: 'Your face is in frame.',
    photoTrialFrame: 'Move your whole face into the frame.', photoTrialRetry: 'Move your whole face into the frame and try again.',
    photoPreview: 'Captured application photo', photoRetake: 'Retake photo', photoDownload: 'Download JPG',
    photoPrivacy: 'Photo capture and effects run on your device.',
    photoOpening: 'Opening the camera…', photoLoading: 'Loading framing guidance…',
    photoNoCamera: 'The camera is unavailable on this device or browser. You can use your camera app and check the photo requirements in the checklist.',
    photoDenied: 'Camera permission was denied. Allow camera access in your browser and try again.',
    photoManual: 'Face and gaze checks are unavailable. Reopen the camera to try again.',
    photoMissing: 'Move into the frame and face the camera.', photoMultiple: 'Keep only one person in the frame.',
    photoCloser: 'Move a little closer to the camera.', photoFarther: 'Move a little farther from the camera.',
    photoCenter: 'Centre your face inside the oval.', photoReady: 'Your face is centred and your eyes are facing the lens. Hold still for the photo.',
    photoStraight: 'Face the camera directly and keep your head upright.',
    photoCameraTooLow: 'The camera looks too low. Raise it to eye level.',
    photoCameraTooHigh: 'The camera looks too high. Lower it to eye level.',
    photoLookLens: 'Look directly at the camera lens.',
    photoHolding: 'Hold your face and gaze steady.',
    photoEyesVisible: 'Open your eyes and move any hair away from them.',
    photoHairCovered: 'Move hair away from your eyes.',
    photoHairLoading: 'Checking for hair around your eyes…',
    photoPassportEars: 'Move your hair aside so both ears are visible and face the camera directly.',
    photoEarsLoading: 'Checking that both ears are visible…',
    photoEarsUnavailable: 'The ear check is unavailable. Close the photo tool and reopen it to try again.',
    photoGlasses: 'Remove your glasses and look at the lens.',
    photoGlassesLoading: 'Loading glasses detection…',
    photoGlassesUnavailable: 'Automatic glasses detection is unavailable. Remove your glasses before taking the photo.',
    photoAdvanced: 'Camera settings', photoLighting: 'Adjust lighting',
    photoAutoFrame: 'Auto framing',
    photoTimer: 'Timer', photoTimerOff: '0 seconds', photoTimerThree: '3 seconds', photoTimerFive: '5 seconds',
    photoCancelTimer: 'Cancel countdown', photoTimerRetry: 'The camera skipped this shot. Centre your face and look at the lens, then try again.',
    photoBackground: 'Virtual white background',
    photoSubmitNote: 'Check with Global Mobility before submitting your photo.',
    photoRoomGuide: 'Use a plain white wall and keep objects out of the frame.',
    photoRoomDark: 'The background looks dark or coloured. Try a well-lit white wall.',
    photoRoomUneven: 'The background looks uneven. Clear objects from the frame and avoid shadows.',
    photoRoomPlain: 'The background looks plain and white.',
    photoBackgroundLoading: 'Preparing the white background…',
    photoBackgroundUnavailable: 'The virtual background couldn’t start. Try again or sit in front of a white wall.',
    photoReview: 'Select Download JPG to save your photo.',
    photoEditor: 'Touch up & makeup',
    photoLiveEditorNote: 'These adjustments apply to your trial and final photos.',
    photoSmooth: 'Soften blemishes', photoUnderEye: 'Reduce dark circles', photoBrows: 'Lightly fill brows', photoFreckles: 'Soften freckles', photoLipColor: 'Lip colour',
    photoLipDefault: 'Original lip colour', photoLipRose: 'Rose', photoLipCoral: 'Coral', photoLipPlum: 'Plum', photoLipRed: 'Rosy red',
    photoLipIntensity: 'Lip colour intensity',
    photoEditError: 'The adjustments couldn’t be applied. Adjust the sliders or set them to 0 and try again.',
    photoSaveError: 'The photo file could not be created. Try taking another photo.',
    timing: 'Processing time', chapters: ['01 · Renewal', '02 · Repatriation']
  }
};

const englishScenes = [
  'Renewal reminder', 'Gather your documents', 'Work permit first', 'Apply for a visa or TRC', 'Collect your documents',
  'Check your eligibility', 'Send your paperwork', 'Arrange your flight', 'Wait for your exit visa', 'Ready to leave'
];

const filmCues = [
  {
    "start": 0.0,
    "chapter": "01 · Gia hạn",
    "title": "Email nhắc gia hạn",
    "icon": "mail",
    "en": "Alex is wrapping up a busy day when a renewal email arrives.",
    "vi": "Alex sắp kết thúc một ngày làm việc bận rộn thì nhận được email nhắc gia hạn."
  },
  {
    "start": 3.72,
    "chapter": "01 · Gia hạn",
    "title": "Email nhắc gia hạn",
    "icon": "mail",
    "en": "Alex checks the work permit, visa or residence card, and passport expiry dates, then tells Global Mobility about upcoming travel.",
    "vi": "Alex kiểm tra hạn giấy phép lao động, visa hoặc thẻ tạm trú và hộ chiếu, rồi báo Global Mobility về lịch đi lại sắp tới."
  },
  {
    "start": 12.683,
    "chapter": "01 · Gia hạn",
    "title": "Chuẩn bị giấy tờ",
    "icon": "file",
    "en": "Alex gathers the passport, current residence card, photo, address confirmation, and any requested health or police checks.",
    "vi": "Alex chuẩn bị hộ chiếu, thẻ tạm trú, ảnh, xác nhận địa chỉ và giấy khám sức khỏe hoặc lý lịch tư pháp nếu được yêu cầu."
  },
  {
    "start": 20.884,
    "chapter": "01 · Gia hạn",
    "title": "Chuẩn bị giấy tờ",
    "icon": "file",
    "en": "Family members may need supporting documents too. Sending everything by the deadline helps prevent delays.",
    "vi": "Người thân có thể cần giấy tờ bổ sung. Gửi đủ hồ sơ đúng hạn giúp tránh chậm trễ."
  },
  {
    "start": 27.408,
    "chapter": "01 · Gia hạn",
    "title": "Giấy phép lao động trước",
    "icon": "clock",
    "en": "Global Mobility reviews the documents and submits the work permit renewal first.",
    "vi": "Global Mobility kiểm tra giấy tờ và nộp hồ sơ gia hạn giấy phép lao động trước."
  },
  {
    "start": 32.613,
    "chapter": "01 · Gia hạn",
    "title": "Giấy phép lao động trước",
    "icon": "clock",
    "en": "The authority generally has five working days for that decision once it receives a complete application.",
    "vi": "Cơ quan xử lý thường có 5 ngày làm việc để quyết định sau khi nhận đủ hồ sơ."
  },
  {
    "start": 39.015,
    "chapter": "01 · Gia hạn",
    "title": "Nộp visa hoặc TRC",
    "icon": "pass",
    "en": "Next, Global Mobility requests the passport for the visa or residence card, files online, then submits in person.",
    "vi": "Tiếp theo, Global Mobility yêu cầu hộ chiếu để làm visa hoặc thẻ tạm trú, nộp trực tuyến rồi nộp trực tiếp."
  },
  {
    "start": 46.753,
    "chapter": "01 · Gia hạn",
    "title": "Nộp visa hoặc TRC",
    "icon": "pass",
    "en": "Allow about five working days for standard processing once the file is complete, plus time to prepare. Pause travel while it is processed.",
    "vi": "Thủ tục thông thường mất khoảng 5 ngày làm việc từ khi nhận đủ hồ sơ, chưa kể thời gian chuẩn bị. Tạm dừng đi lại trong lúc xử lý."
  },
  {
    "start": 54.648,
    "chapter": "01 · Gia hạn",
    "title": "Nhận lại giấy tờ",
    "icon": "check",
    "en": "When approved, Global Mobility tells Alex when to collect the passport and renewed documents.",
    "vi": "Sau khi hồ sơ được duyệt, Global Mobility báo cho Alex thời gian nhận hộ chiếu và giấy tờ mới."
  },
  {
    "start": 60.886,
    "chapter": "02 · Hồi hương",
    "title": "Xác nhận điều kiện hỗ trợ",
    "icon": "bag",
    "en": "Now meet Jordan, who is finishing a role at RMIT Vietnam.",
    "vi": "Tiếp theo là Jordan, người sắp kết thúc công việc tại RMIT Vietnam."
  },
  {
    "start": 65.045,
    "chapter": "02 · Hồi hương",
    "title": "Xác nhận điều kiện hỗ trợ",
    "icon": "bag",
    "en": "Global Mobility emails eligible staff. If you resign, you need at least twelve months of service to qualify.",
    "vi": "Global Mobility gửi email cho nhân viên đủ điều kiện. Nếu tự nghỉ việc, bạn cần làm việc ít nhất 12 tháng để đủ điều kiện."
  },
  {
    "start": 72.167,
    "chapter": "02 · Hồi hương",
    "title": "Gửi hồ sơ xuất cảnh",
    "icon": "file",
    "en": "Jordan sends the passport, residence card, forms, and local residence registration promptly, along with any requested documents for dependants.",
    "vi": "Jordan gửi sớm hộ chiếu, thẻ tạm trú, biểu mẫu, đăng ký tạm trú và giấy tờ người phụ thuộc theo yêu cầu."
  },
  {
    "start": 81.533,
    "chapter": "02 · Hồi hương",
    "title": "Đặt chuyến bay",
    "icon": "plane",
    "en": "For eligible staff and approved direct dependants, Global Mobility arranges a one way economy flight to your home country.",
    "vi": "Global Mobility sắp xếp chuyến bay phổ thông một chiều về nước cho nhân viên đủ điều kiện và người phụ thuộc trực tiếp đã được duyệt."
  },
  {
    "start": 89.195,
    "chapter": "02 · Hồi hương",
    "title": "Đặt chuyến bay",
    "icon": "plane",
    "en": "The team books through the RMIT travel vendor. Check with them before buying any ticket.",
    "vi": "Nhóm đặt vé qua nhà cung cấp của RMIT. Hãy hỏi nhóm trước khi mua vé."
  },
  {
    "start": 94.515,
    "chapter": "02 · Hồi hương",
    "title": "Chờ duyệt visa xuất cảnh",
    "icon": "clock",
    "en": "Global Mobility prepares and submits the exit visa application. Ask them how long processing will take before you set your travel date.",
    "vi": "Global Mobility chuẩn bị và nộp hồ sơ visa xuất cảnh. Hỏi nhóm về thời gian xử lý trước khi chốt ngày đi."
  },
  {
    "start": 102.641,
    "chapter": "02 · Hồi hương",
    "title": "Chờ duyệt visa xuất cảnh",
    "icon": "clock",
    "en": "While the passport is being processed, pause all domestic and international travel.",
    "vi": "Trong lúc hộ chiếu đang được xử lý, hãy tạm dừng mọi chuyến đi nội địa và quốc tế."
  },
  {
    "start": 107.88,
    "chapter": "02 · Hồi hương",
    "title": "Sẵn sàng rời Việt Nam",
    "icon": "check",
    "en": "Once the exit visa is approved, Jordan collects the passport, and flies before the visa expires, within fifteen days of finishing work.",
    "vi": "Sau khi visa xuất cảnh được duyệt, Jordan nhận lại hộ chiếu, và bay trước khi visa hết hạn, trong vòng 15 ngày kể từ ngày kết thúc công việc."
  },
  {
    "start": 116.684,
    "chapter": "02 · Hồi hương",
    "title": "Sẵn sàng rời Việt Nam",
    "icon": "check",
    "en": "Thank you for your contribution to RMIT Vietnam, and safe travels.",
    "vi": "Cảm ơn bạn đã đóng góp cho RMIT Vietnam. Chúc bạn có chuyến đi an toàn."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {englishGuides, homeJourneys, faqEntries, guideChecklists, checklistSources, ui, planDetails, timelineTasks};
}
