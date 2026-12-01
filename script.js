const translations = {
  en: {
    skip: 'Skip to content', siteName: 'Shang Gao (Gale)', navHome: 'Home', navAbout: 'About me', navResearch: 'Research', navCv: 'CV', navBlog: 'Blog', navLife: 'Beyond research', navContact: 'Contact',
    heroEyebrow: 'CALTECH / NEUROSCIENCE', heroLineOne: 'Shang Gao', heroLineTwo: '(Gale)', heroSubtitle: 'PhD Student at Caltech',
    heroIntro: 'How does the brain continually learn from the environment with so much noise, and be able to generalize, abstract and perform tasks? How do we have such cognitive flexibility that we can rapidly switch between tasks? When we are imagining or even dreaming, what is the communication between different brain regions? And how do we imagine things we have never seen? I approach all these questions at different levels, but mainly through computational analysis and modeling based on single-neuron recording data.',
    exploreResearch: 'Explore my research', heroAsideLabel: 'Research interests',
    heroTrailOne: 'Neural coding in visual cortex', heroTrailTwo: 'Dendritic computation', heroTrailThree: 'Cognitive flexibility', heroTrailFour: 'Imagination & memory',

    aboutTitle: 'About me', aboutQuestionsLabel: 'Questions I think about', aboutLead: 'I use computational models and data analysis tools, combined with intracranial recording techniques, to study how the brain compresses, learns, and generalizes information from noisy environments, and how the brain acts as an internal generative model of the world.',
    aboutBody: 'I am a PhD student in Computation & Neural Systems at Caltech, where I began in September 2025. During my master’s in Biomedical Engineering at CMU, I used deep learning models to study the neural code in primary visual cortex. I then worked as a research technician at MIT, studying how different parts of a neuron contribute to different computations and information processing, and the function of a 3–5 Hz rhythm in mouse visual cortex.',
    positionLabel: 'Current position', positionValue: 'PhD student · Caltech', labLabel: 'Lab', interestsLabel: 'Interests', interestsValue: 'Neural coding · Dendritic computation · Cognitive flexibility · Imagination',

    researchTitle: 'Research', researchIntro: 'From the neural code in visual cortex, to dendrites, to cognition.',
    groupEarlier: 'Earlier work', groupRotations: 'PhD rotations · Caltech', groupDirections: 'Current directions', directionsBody: 'I recently joined the lab where I did my second and third rotations, and I am still shaping my direction. Task switching is one direction I am working on. Another potential idea is compression and abstraction: what computations let us compress natural experience into abstract concepts and internal world models that generalize to new situations from only a few samples?', groupLife: 'Interests', groupBlog: 'Notes',
    p1Type: 'CMU · Master’s research', p1Title: 'The neural code in primary visual cortex', p1Body: 'Used deep learning models to study the neural code in primary visual cortex (V1).',
    p2Type: 'MIT · Dendritic computation', p2Title: 'Different parts of a neuron, different computations', p2Body: 'Studied at a systems level how different parts of a neuron, such as apical and basal dendrites, contribute to different computations and information processing while mice view visual stimuli.',
    p3Type: 'MIT · Collaborative project', p3Title: 'What are 3–5 Hz oscillations for?', p3Body: 'Studied at a systems level how visually evoked 3–5 Hz oscillations in the mouse visual cortex and thalamus contribute to visual perception, memory replay, and plasticity, from the individual synapse level to the neuronal population level.',
    p4Type: 'Rotation 1', p4Title: 'Concept-like units in a virtual agent', p4Body: 'Built an agent in a virtual environment to ask whether units resembling multimodal concept cells emerge.',
    p5Type: 'Rotation 2', p5Title: 'Reconfiguration and inertia in human task switching', p5Body: 'Analyzed large populations of single neurons in the human medial frontal cortex while neurosurgical patients performed instructed task switching. Task representations reconfigure on switch trials, and inertia in baseline task-context representations predicts upcoming switch costs, supporting both the reconfiguration and task-set inertia theories.',
    p6Type: 'Rotation 3', p6Title: 'Imagination: IT–hippocampus interaction', p6Body: 'Studying interaction and synchrony between inferotemporal cortex (IT) and the hippocampus during imagination.',

    cvTitle: 'Curriculum vitae', cvLead: 'CMU, MIT, and now Caltech.',
    cvDateOne: 'Sep 2025–present', cvRoleOne: 'PhD student, Computation & Neural Systems', cvPlaceOne: 'California Institute of Technology', cvRotations: 'Rotations: concept-like units in a virtual agent · reconfiguration and inertia in task switching · synchrony during imagination',
    cvDateTwo: '2023–2025', cvRoleTwo: 'Research Technician', cvPlaceTwo: 'Massachusetts Institute of Technology · Dendritic computation: how different parts of a neuron contribute to different computations · 3–5 Hz oscillations',
    cvDateThree: '2021–2023', cvRoleThree: 'M.S. in Biomedical Engineering', cvPlaceThree: 'Carnegie Mellon University · Neural code in primary visual cortex', cvNote: 'Full CV available upon request.',

    blogTitle: 'Blog', blogLead: 'Things I am still thinking through.', blogBody: 'Notes on neuroscience, physics, and questions that do not fit neatly into a paper.', blogCount: '00 / POSTS', blogEmptyTitle: 'On the way.', blogEmptyBody: 'I will put the first one here when it is ready.',
    lifeTitle: 'Beyond research', lifeLead: 'Interests and notes from outside the lab.', lifeBody: 'I enjoy physics, and I will use this space for other interests, bits of life, and notes on questions I am still thinking through.', lifeInterestLabel: 'AN INTEREST BEYOND THE LAB', lifeInterestTitle: 'Physics', lifeInterestBody: 'I enjoy physics and the connections between physical and neural systems.',
    lifeHikingLabel: 'OUTDOORS', lifeHikingTitle: 'Hiking', lifeHikingBody: 'I love hiking and spending time outdoors.', lifeMusicLabel: 'MUSIC', lifeMusicTitle: 'Singing & music', lifeMusicBody: 'I love singing and listening to music.',
    contactLabel: 'Contact', contactTitle: 'Get in touch.', contactBody: 'For research questions or collaborations, you can reach me here.', emailLabel: 'Email', linksLabel: 'LinkedIn',
    footerLine: 'Neural computation · Caltech', backToTop: 'Back to top ↑', fieldHint: 'Spiking network · move or click to stimulate'
  },
  zh: {
    skip: '跳到正文', siteName: 'Shang Gao (Gale)', navHome: '首页', navAbout: '关于我', navResearch: '研究', navCv: '经历', navBlog: '博客', navLife: '研究之外', navContact: '联系',
    heroEyebrow: '加州理工学院 / 神经科学', heroLineOne: 'Shang Gao', heroLineTwo: '(Gale)', heroSubtitle: '加州理工学院博士生',
    heroIntro: '大脑如何在充满噪声的环境中持续学习，并做到泛化、抽象和完成任务？我们为什么拥有如此的认知灵活性，能在任务之间快速切换？当我们想象甚至做梦时，不同脑区之间在如何交流？我们又是如何想象从未见过的事物的？我从不同层面研究这些问题，但主要通过基于单神经元记录数据的计算分析与建模。',
    exploreResearch: '看看我的研究', heroAsideLabel: '研究兴趣',
    heroTrailOne: '视觉皮层的神经编码', heroTrailTwo: '树突计算', heroTrailThree: '认知灵活性', heroTrailFour: '想象与记忆',

    aboutTitle: '关于我', aboutQuestionsLabel: '我在想的问题', aboutLead: '我结合计算模型、数据分析工具与颅内记录技术，研究大脑如何从充满噪声的环境中压缩、学习并泛化信息，以及大脑如何作为一个关于世界的内部生成模型运作。',
    aboutBody: '2025 年 9 月，我来到加州理工学院攻读计算与神经系统（CNS）博士。在 CMU 读生物医学工程硕士期间，我用深度学习模型研究初级视觉皮层的神经编码；之后在 MIT 担任研究技术员，研究神经元的不同部分如何参与不同的计算与信息处理，以及小鼠视觉皮层中 3–5 Hz 节律的功能。',
    positionLabel: '目前', positionValue: '博士生 · 加州理工学院', labLabel: '实验室', interestsLabel: '研究兴趣', interestsValue: '神经编码 · 树突计算 · 认知灵活性 · 想象',

    researchTitle: '研究', researchIntro: '从视觉皮层的神经编码，到树突，再到认知。',
    groupEarlier: '早期工作', groupRotations: '博士轮转 · 加州理工学院', groupDirections: '目前的方向', directionsBody: '我最近加入了第二、三次轮转所在的实验室，研究方向还在慢慢成形。任务切换是我正在做的一个方向；另一个可能的想法是压缩与抽象：我们靠怎样的计算，把自然经验压缩成抽象的概念和内部世界模型，并且只用很少的样本，就能泛化到新的情境里？', groupLife: '兴趣', groupBlog: '随笔',
    p1Type: 'CMU · 硕士研究', p1Title: '初级视觉皮层的神经编码', p1Body: '用深度学习模型研究初级视觉皮层（V1）的神经编码。',
    p2Type: 'MIT · 树突计算', p2Title: '神经元的不同部分，不同的计算', p2Body: '在小鼠观看视觉刺激时，从系统层面研究神经元的不同部分（如顶树突与基树突）如何参与不同的计算与信息处理。',
    p3Type: 'MIT · 合作研究', p3Title: '3–5 Hz 振荡有什么用？', p3Body: '从系统层面研究小鼠视觉皮层和丘脑中由视觉诱发的 3–5 Hz 振荡，如何参与视觉知觉、记忆重放和可塑性，尺度从单个突触一直到神经元群体。',
    p4Type: '轮转 1', p4Title: '虚拟智能体中的类概念单元', p4Body: '在虚拟环境中构建智能体，探究其中是否会出现类似多模态概念细胞的单元。',
    p5Type: '轮转 2', p5Title: '人类任务切换中的重构与惯性', p5Body: '在神经外科患者执行指令性任务切换时，分析内侧额叶皮层中大量单神经元的活动。任务表征在切换试次中发生重构，而基线任务情境表征中的惯性可以预测即将出现的切换代价，同时支持重构理论和任务集惯性理论。',
    p6Type: '轮转 3', p6Title: '想象：IT 与海马的交互', p6Body: '研究想象过程中下颞叶皮层（IT）与海马之间的交互与同步。',

    cvTitle: '经历', cvLead: '从 CMU 到 MIT，现在在 Caltech。',
    cvDateOne: '2025.09—至今', cvRoleOne: '博士生 · 计算与神经系统', cvPlaceOne: '加州理工学院', cvRotations: '轮转：虚拟智能体中的类概念单元 · 任务切换中的重构与惯性 · 想象中的同步',
    cvDateTwo: '2023—2025', cvRoleTwo: '研究技术员', cvPlaceTwo: '麻省理工学院 · 树突计算：神经元不同部分如何参与不同的计算 · 3–5 Hz 振荡',
    cvDateThree: '2021—2023', cvRoleThree: '生物医学工程硕士', cvPlaceThree: '卡内基梅隆大学 · 初级视觉皮层的神经编码', cvNote: '完整简历可应要求提供。',

    blogTitle: '随笔与记录', blogLead: '把还没想明白的事记下来。', blogBody: '这里会写研究中的疑问、读书时的旁枝末节，也会写一点物理。', blogCount: '暂无文章', blogEmptyTitle: '在路上。', blogEmptyBody: '第一篇写好就放在这里。',
    lifeTitle: '研究之外', lifeLead: '实验室之外的兴趣与随笔。', lifeBody: '我喜欢物理，也想在这里慢慢记下研究之外的兴趣、日常，以及还没想明白的问题。', lifeInterestLabel: '一个长期兴趣', lifeInterestTitle: '物理', lifeInterestBody: '我喜欢物理，也常常忍不住用物理的眼光回头看神经科学。',
    lifeHikingLabel: '户外', lifeHikingTitle: '徒步', lifeHikingBody: '喜欢徒步，也喜欢待在户外。', lifeMusicLabel: '音乐', lifeMusicTitle: '唱歌与音乐', lifeMusicBody: '喜欢唱歌，也喜欢听音乐。',
    contactLabel: '联系', contactTitle: '欢迎联系。', contactBody: '想交流研究或合作，可以从这里联系我。', emailLabel: '邮箱', linksLabel: 'LinkedIn',
    footerLine: '神经计算 · 加州理工学院', backToTop: '回到顶部 ↑', fieldHint: '脉冲神经网络 · 移动鼠标或点击来刺激它'
  }
};

const languageButton = document.querySelector('.language-switch');
const year = document.querySelector('#year');
year.textContent = new Date().getFullYear();

function setLanguage(language) {
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = translations[language][element.dataset.i18n]; });
  document.querySelector('.lang-current').textContent = language === 'zh' ? '中文' : 'EN';
  document.querySelector('.lang-next').textContent = language === 'zh' ? 'EN' : '中文';
  languageButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换为中文');
  languageButton.setAttribute('aria-pressed', language === 'zh');
  document.querySelector('.wordmark').setAttribute('aria-label', language === 'zh' ? '返回首页' : 'Home');
  document.querySelector('.desktop-nav').setAttribute('aria-label', language === 'zh' ? '主导航' : 'Main navigation');
  try { localStorage.setItem('academicSiteLanguage', language); } catch (error) { /* The switch still works if storage is unavailable. */ }
}

languageButton.addEventListener('click', () => setLanguage(document.documentElement.lang === 'zh-CN' ? 'en' : 'zh'));
let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem('academicSiteLanguage') || 'en'; } catch (error) { /* Use English when storage is unavailable. */ }
setLanguage(savedLanguage === 'zh' ? 'zh' : 'en');
try { localStorage.removeItem('academicSiteThemeV2'); } catch (error) { /* ignore */ }
