export const products = [
  {
    slug: "cnc-machining-parts",
    category: "CNC 加工",
    name: "Custom CNC Machining Parts",
    buyer: "海外 OEM 采购 / 设备厂工程师",
    promise: "按图纸快速判断材料、精度、表面处理和报价信息",
    specs: ["Aluminum / Stainless Steel / Brass / POM", "Tolerance up to +/-0.01mm", "CNC milling, turning, drilling, tapping", "Anodizing, plating, polishing, heat treatment"],
    trust: ["设备清单 + 加工范围", "CMM / caliper / gauge QC 流程", "图纸保密与样品确认", "出口包装和交期说明"],
    cta: "Upload Drawing for Quote"
  },
  {
    slug: "fiber-laser-cutting-machine",
    category: "激光设备",
    name: "Fiber Laser Cutting Machine",
    buyer: "金属加工厂 / 设备经销商",
    promise: "用材料、厚度和预算推荐 1kW-30kW 机型",
    specs: ["1000W-30000W power range", "Sheet metal / tube cutting options", "Raycus / IPG laser source options", "CE documents and dealer support"],
    trust: ["切割厚度表", "样品视频和应用图库", "安装培训与远程售后", "备件包和经销商资料"],
    cta: "Get Machine Recommendation"
  },
  {
    slug: "cnc-router-woodworking",
    category: "CNC 设备",
    name: "CNC Router for Woodworking",
    buyer: "家具厂 / 广告加工厂 / 门板厂",
    promise: "按材料、台面尺寸、产能和电压匹配配置",
    specs: ["1325 / 1530 / 2040 table sizes", "ATC spindle and vacuum table options", "DSP / Syntec / Mach3 control systems", "Door panel, cabinet, signage, mold applications"],
    trust: ["配置对比表", "应用视频和样品库", "安装调试流程", "电压、包装、海运说明"],
    cta: "Choose My CNC Router"
  }
];

export const outreachEmails = [
  {
    subject: "Your CNC website may be losing RFQs from overseas buyers",
    preview: "Hi {{Name}}, I checked your website and noticed buyers cannot quickly send drawings for quotation...",
    body: ["指出当前官网问题：RFQ 入口、加工范围、QC 信任不足", "给一张诊断截图或对比页", "邀请老板看 20 分钟改造方案"]
  },
  {
    subject: "A better product page for your fiber laser cutting machine",
    preview: "Many dealers compare cutting thickness, parts brand and after-sales support before replying...",
    body: ["聚焦经销商关心的功率、厚度、售后", "展示改版后产品详情页结构", "引导回复目标市场和主推机型"]
  },
  {
    subject: "Can I show you a CNC router inquiry page sample?",
    preview: "Your router models are complete, but overseas buyers still need help choosing the right configuration...",
    body: ["承认产品丰富", "指出选型路径缺失", "用免费样例换一次沟通"]
  }
];

export const whatsappTemplates = [
  "老板，我看了贵司官网。CNC/激光产品本身没问题，主要是海外买家看完不知道怎么询价。我做了一个诊断样例，方便发您看看吗？",
  "如果客户要买激光切割机，他第一眼会问：切多厚、用什么配置、售后谁负责。您官网这些信息有，但不够集中。我可以给您做一版改造前后对比。",
  "我不是卖系统，先帮您把一个产品页改成能收询盘的样子。看完觉得有用，再谈整站改造和报价。"
];

export const quoteItems = [
  ["首页成交第一屏", "行业定位、核心卖点、主 CTA、信任背书", "1 天"],
  ["产品列表 + 详情页", "CNC/激光产品分类、参数表、应用、RFQ 表单", "2 天"],
  ["询盘路径改造", "WhatsApp、图纸上传提示、表单字段、邮件文案", "1 天"],
  ["信任模块", "设备/QC/证书/售后/FAQ/案例模块", "2 天"],
  ["上线与复盘", "Vercel 部署、移动端检查、老板沟通话术", "1 天"]
];
