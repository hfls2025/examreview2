// 当前字体大小
let currentFontSize = 16;

// 题目状态记录（0=未显示答案，1=已显示答案）
let questionStates = {};

// 解析数据
const explanations = {
    21: '<strong>21. C. unbelievably</strong><br><strong>解析</strong>：前文将阅读纵横字谜的感受比喻为"walking through syrup"（像在糖浆中行走），这强调了缓慢和困难的程度。"temporarily"表示暂时地，"hardly"表示几乎不，"mildly"表示轻微地，都不符合这种强烈的困难感受。"unbelievably"（难以置信地）与"slow and hard"搭配，强调了这种缓慢和困难达到了令人难以置信的程度，与比喻一致。',
    22: '<strong>22. D. concerned</strong><br><strong>解析</strong>：当助理看到叙述者的异常状态时，联系了妻子并送医，这表现出关心和担忧。"concerned"意为担忧的、关心的，符合上下文。其他选项："curious"（好奇的）、"shy"（害羞的）、"casual"（随意的）都不符合助理应有的反应。',
    23: '<strong>23. B. deals</strong><br><strong>解析</strong>："deals with"是一个固定短语，意为"处理、涉及、与...相关"，这里指大脑中负责沟通的区域。"the part of my brain that deals with communication"表示"负责沟通的大脑部分"。其他选项："messes with"（干扰）、"identifies with"（认同）、"cooperates with"（合作）都不符合医学描述。',
    24: '<strong>24. C. impossible</strong><br><strong>解析</strong>：前文提到"difficult"（困难），后接"or"表示递进关系，需要一个比"difficult"程度更深的词。"impossible"（不可能）符合这种递进关系，表示"困难甚至不可能"。其他选项："practical"（实用的）、"strange"（奇怪的）、"innocent"（天真的）都不符合这种病情描述。',
    25: '<strong>25. A. rebuilding</strong><br><strong>解析</strong>：中风后，叙述者失去了原有的语言能力，康复过程不是简单的"improving"（改善），而是"rebuilding"（重建）能力。其他选项："gaining"（获得）不准确，因为他曾经拥有这些能力；"revealing"（揭示）不符合语境；"improving"（改善）程度不够，因为他是从丧失到恢复。',
    26: '<strong>26. C. wandered</strong><br><strong>解析</strong>："mind wandered"是一个常用表达，意为"思绪漫游、徘徊"，这里形象地描述了在黑暗中寻找词语时思绪混乱、漫无目的的状态。其他选项："slipped"（滑落）、"doubted"（怀疑）、"escaped"（逃离）都不符合"mind"的搭配习惯和语境。',
    27: '<strong>27. D. defined</strong><br><strong>解析</strong>："defined myself as a publisher"表示"将自己定义为出版商"，强调身份认同和自我认知。其他选项："informed"（告知）、"evaluated"（评估）、"reflected"（反映）都不如"defined"准确地表达身份认同。',
    28: '<strong>28. A. angry</strong><br><strong>解析</strong>：当意识到无法回归旧职、告别过去的自己时，人们通常会感到"angry"（愤怒）。其他选项："cautious"（谨慎的）、"awesome"（极好的）、"merciless"（无情的）都不符合这种失落和挫折的情绪反应。',
    29: '<strong>29. B. trying</strong><br><strong>解析</strong>：后文提到尝试读诗，所以这里应该是"devoted myself to trying"（致力于尝试）。其他选项："speaking"（说话）、"writing"（写作）、"managing"（管理）都与后文"tried reading poetry"不直接对应。',
    30: '<strong>30. C. so</strong><br><strong>解析</strong>：前句"不能读小说报纸"和后句"尝试读诗"之间存在因果关系，用"so"（所以）连接。其他选项："since"（自从/因为）、"until"（直到）、"as"（当...时/因为）都不符合这种因果关系。',
    31: '<strong>31. B. patience</strong><br><strong>解析</strong>：学习以更慢的速度阅读需要"patience"（耐心）。其他选项："favor"（好意）、"sympathy"（同情）、"comfort"（安慰）都不如"patience"贴合学习缓慢进步的过程。',
    32: '<strong>32. B. slow down</strong><br><strong>解析</strong>：与后文"enjoy it"（享受它）呼应，叙述者学会了"slow down"（放慢节奏）并享受生活。其他选项："speed up"（加速）与语境相反；"lie down"（躺下）、"cheer up"（振作）都不符合上下文。',
    33: '<strong>33. A. Gradually</strong><br><strong>解析</strong>：接受新身份、告别旧我是一个"逐渐"的过程。其他选项："Hopefully"（希望地）表达愿望而非过程；"Narrowly"（勉强地）通常用于险胜或逃脱；"Finally"（最终）强调结果而非过程。',
    34: '<strong>34. C. rank</strong><br><strong>解析</strong>："rank the importance"表示"排序重要性"，即给生活中的事物按重要性排序。其他选项："arrange"（安排）通常指安排时间或空间；"compare"（比较）不准确，因为这里强调排序而非比较；"declare"（宣布）不符合上下文。',
    35: '<strong>35. D. family</strong><br><strong>解析</strong>：与前文"relationship with my family is deeper than ever"呼应，现在他更看重家庭，自视为"family man"（家庭人）。其他选项："genius"（天才）、"community"（社区）、"dignity"（尊严）都不如"family"贴合主题。',
    36: '<strong>36. C</strong><br><strong>解析</strong>：第三段明确提到"Russ’ condition resulted in him living on the streets in Florida for 4 years"，即在2018年前，他无家可归了几年。其他选项：A文中未提及失去生活信心；B文中说手指变形但不能弯曲，并非完全不能工作；D计算机技能变差文中未明确提及。',
    37: '<strong>37. B</strong><br><strong>解析</strong>：第四段提到"Typewise...enabling him to communicate with people, and therefore get help"，即通过更好地沟通来改善生活。其他选项：A太笼统；C文中未提及创建社交媒体；D文中未提及他向残疾人推广该应用。',
    38: '<strong>38. A</strong><br><strong>解析</strong>：最后一段提到"at least I have something to do and something to look forward to"，表明他对当前工作感到满意。其他选项：B（无聊）、C（有前途但未强调）、D（有挑战性但未强调）都不如A准确。',
    39: '<strong>39. D</strong><br><strong>解析</strong>：最后一段明确说"had been unaware that their unique keyboard design could help people with disabilities"，即公司原本不知道他们的设计能帮助残疾人。其他选项：A（感激）可能但未明确；B（赚更多钱）未提及；C（一直以帮助残疾人为目标）与最后一段矛盾。',
    40: '<strong>40. D</strong><br><strong>解析</strong>：全文主线是Russ通过发现Typewise键盘应用重建生活。其他选项：A未突出Typewise的关键作用；B公司并非主动帮助；C未提及在残疾人群中流行。',
    41: '<strong>41. B</strong><br><strong>解析</strong>：第四段提到解池被称为"中国的死海"，并说"floating here is an unforgettable experience"，与死海的共同点是人们可以在其中漂浮。其他选项：A解池是硫酸盐湖，死海是氯化物湖；C含盐量文中未比较；D工业用水未提及。',
    42: '<strong>42. D</strong><br><strong>解析</strong>：第七段明确解释了解池是"closed basin" lake（封闭盆地湖），"doesn’t flow out to a river or ocean"，这解释了为什么盐分能保持如此高。其他选项：A降雨量未提及；B其他盐湖水流入未提及；C微生物产盐未提及。',
    43: '<strong>43. C</strong><br><strong>解析</strong>：第九段明确说"colors...have to do with the species of animals and plants living in the water"，并举了卤虫、轮虫等例子。其他选项：A矿物质未提及；B硫酸盐与颜色无关；D黑泥在湖底，不是颜色来源。',
    44: '<strong>44. A</strong><br><strong>解析</strong>："draw"在文中作为名词，意为"吸引点、吸引力"，"attraction"是最佳同义替换。其他选项：B feature（特色）、C luck（运气）、D pull（拉力）都不如attraction准确。',
    45: '<strong>45. C</strong><br><strong>解析</strong>：①文中提到"eye-popping colorful surfaces"使其在社交媒体走红；③文中提到黑泥有修复特性；④文中提到解池出现在庆祝建国70周年的电视特别节目中。②文中解释了形成原因但并不"神秘"，且未作为旅游宣传重点。',
    46: '<strong>46. A</strong><br><strong>解析</strong>：第一段通过多个例子（周五晚航班、假日酒店、暴风雨中的出租车）解释动态定价是根据需求调整价格的系统。其他选项：B（寻找目标客户）、C（促进共享经济）、D（提供折扣吸引客户）都不准确。',
    47: '<strong>47. D</strong><br><strong>解析</strong>：第二段提到"On Amazon.com alone, millions of price changes occur within a day"，并说AI工具可以通过机器学习算法建议最佳价格，这暗示实时调价使在线商店获益。其他选项：A（提供最具竞争力的价格）未提及；B（通过调价迷惑顾客）未提及；C（过度依赖算法）未提及。',
    48: '<strong>48. B</strong><br><strong>解析</strong>：文中未比较超市价格与在线价格的高低。其他选项都是文中明确提到的动态定价例子：A酒吧假日涨价；C打车软件高峰加价；D超市临期产品调价。',
    49: '<strong>49. A</strong><br><strong>解析</strong>：第三段提到实体店采用动态定价"depending on the time of day, stock levels"，第四段提到"depending on the financial situations of their customer base"，都是为了匹配供需。其他选项：B（提升客户体验）、C（保持价格一致）、D（与在线商店竞争）都不准确。',
    50: '<strong>50. C</strong><br><strong>解析</strong>：最后一段提到"customers are willing to turn a blind eye to being charged more"（顾客不会对加价视而不见）和"lose faith in a company if they believe they are being overcharged"（如果认为被多收费会失去信任），表明顾客可能抵制。其他选项：A（转向最低价）、B（抗议太烦人）、D（理所当然完全接受）都不准确。',
    51: '<strong>51. They are the Offices of Time in Italy. An example is delaying starting times to avoid rush hours.</strong><br><strong>解析</strong>：第二段明确介绍了"Uffici Tempil"是"Offices of Time"，并举例说明它们的工作，如"delaying the starting times in schools, offices and factories to avoid rush hours"。',
    52: '<strong>52. To increase efficiency and productivity of the city.</strong><br><strong>解析</strong>：第二段明确提到"The main aim in all this is to increase efficiency and productivity of the city"。',
    53: '<strong>53. Because they need more time in the afternoon for family and shopping.</strong><br><strong>解析</strong>：第三段明确说明女性偏好六天较短工作制的原因是"give employees more time in the afternoon to be with children or to get the shopping"。',
    54: '<strong>54. They open seven days a week and some become 24-hour cities.</strong><br><strong>解析</strong>：第五段明确提到"many city centres are now open for shopping seven days a week" and "promote themselves as ‘24-hour cities’"。',
    55: '<strong>55. The changing nature of time and the adaptability of city structures should be considered.</strong><br><strong>解析</strong>：最后一段提到"Time is flexible, but buildings aren’t"和"The mismatch...is a serious architectural and planning problem"，以及"Adaptability has become the key skill"。',
    56: '<strong>56. pronunciation</strong><br><strong>解析</strong>：标准发音是英语口语的开始。"pronunciation"意为"发音"。',
    57: '<strong>57. survival</strong><br><strong>解析</strong>：全球变暖威胁野生动物的生存。"survival"意为"生存"。',
    58: '<strong>58. convenient</strong><br><strong>解析</strong>：便捷的交通是在该市建厂的主要因素之一。"convenient"意为"方便的、便捷的"。',
    59: '<strong>59. spread</strong><br><strong>解析</strong>：呼吸道疾病在全国迅速传播。"spread"意为"传播"，过去式为spread。',
    60: '<strong>60. automatically</strong><br><strong>解析</strong>：加热器会自动在3分钟后断电。"automatically"意为"自动地"。',
    61: '<strong>61. majority</strong><br><strong>解析</strong>：硅谷工程技术人员的大多数是亚裔。"majority"意为"大多数"。',
    62: '<strong>62. envious</strong><br><strong>解析</strong>：不要羡慕别人拥有的东西。"envious"意为"羡慕的、嫉妒的"。',
    63: '<strong>63. equipment</strong><br><strong>解析</strong>：做优质直播需要各种设备。"equipment"意为"设备"，不可数名词。',
    64: '<strong>64. received</strong><br><strong>解析</strong>：露西终于收到了一家大公司的面试邀请。"received"意为"收到"，过去式。',
    65: '<strong>65. individual</strong><br><strong>解析</strong>：参与个人运动和团体活动都有益。"individual"意为"个人的"，与"group"相对。',
    66: '<strong>66. In recognition of</strong><br><strong>解析</strong>：由于他对文学的突破性贡献，Jörg Fischer被授予2023年诺贝尔文学奖。"In recognition of"意为"认可、表彰"。',
    67: '<strong>67. a swarm of</strong><br><strong>解析</strong>：登山者接近河岸时，看到一大群蝴蝶。"a swarm of"意为"一大群"，常用于昆虫。',
    68: '<strong>68. consists of</strong><br><strong>解析</strong>：形成性评价中，学生成绩由几个因素组成。"consists of"意为"由...组成"。',
    69: '<strong>69. To their amazement</strong><br><strong>解析</strong>：令他们惊讶的是，沙特阿拉伯骆驼选美比赛的组织者发现40多只骆驼被注射了肉毒杆菌。"To their amazement"意为"令他们惊讶的是"。',
    70: '<strong>70. thanks to</strong><br><strong>解析</strong>：大卫·贝克汉姆取得了显著成功，这归功于他的奉献、技能和魅力。"thanks to"意为"多亏、由于"。',
    71: '<strong>71. the other way round</strong><br><strong>解析</strong>：每个人都以为今年是暖冬，但事实完全相反。"the other way round"意为"相反地"。',
    72: '<strong>72. are fed up with</strong><br><strong>解析</strong>：如果你厌倦了日常生活的固定模式，缺乏工作灵感，是时候来我们的主题公园度假了。"are fed up with"意为"厌倦"。',
    73: '<strong>73. are sticking up for</strong><br><strong>解析</strong>：随着越来越多人支持女权，焦点转向了性别不平等问题。"are sticking up for"意为"支持、维护"。',
    74: '<strong>74. to take place</strong><br><strong>解析</strong>：能源消耗的许多积极变化预计在不久的将来会发生。"to take place"意为"发生"，不定式表预期。',
    75: '<strong>75. was determined to</strong><br><strong>解析</strong>：经历了猫非法交易的心碎现实后，韩佳丽决心为更严格的法律法规工作。"was determined to"意为"决心做某事"。',
    76: '<strong>76. which</strong><br><strong>解析</strong>：非限制性定语从句，指代前面整个句子"ChatGPT makes silly mistakes"，用which引导。',
    77: '<strong>77. actually</strong><br><strong>解析</strong>：修饰动词works，需要副词形式。"actual"的副词形式是"actually"（实际上）。',
    78: '<strong>78. be tricked</strong><br><strong>解析</strong>：情态动词can后接动词原形，且ChatGPT是被欺骗，用被动语态"be tricked"。',
    79: '<strong>79. truth</strong><br><strong>解析</strong>：定冠词the后接名词，tell the truth是固定搭配，意为"说实话"。',
    80: '<strong>80. Evaluating</strong><br><strong>解析</strong>：作句子主语，需要动名词形式"Evaluating"（评估）。',
    81: '<strong>81. their</strong><br><strong>解析</strong>：指代"ChatGPT and other large language models"，用形容词性物主代词"their"。',
    82: '<strong>82. a</strong><br><strong>解析</strong>：causal understanding是可数名词单数，且第一次提到，用不定冠词"a"。',
    83: '<strong>83. at</strong><br><strong>解析</strong>：be better at是固定搭配，意为"更擅长"。',
    84: '<strong>84. to increase</strong><br><strong>解析</strong>：have the potential to do是固定搭配，意为"有潜力做某事"。',
    85: '<strong>85. and</strong><br><strong>解析</strong>：连接两个并列成分"about accuracy" and "benefiting people"，用并列连词"and"。'
};

document.addEventListener('DOMContentLoaded', function() {
    loadPage('overview');
});

// 加载页面
function loadPage(pageName) {
    fetch(`pages/${pageName}.html`)
        .then(response => response.text())
        .then(html => {
            document.getElementById('pageContainer').innerHTML = html;
            updateActiveNav(pageName);
            initializeResizer();
            
            if (pageName === 'listening') {
                initializeSectionInteractions(1, 20);
            } else if (pageName === 'cloze') {
                initializeSectionInteractions(21, 35);
            } else if (pageName === 'reading') {
                initializeSectionInteractions(36, 55);
            } else if (pageName === 'word') {
                initializePassageInteractions();
            } else if (pageName === 'phrase') {
                initializePassageInteractions();
            } else if (pageName === 'passage') {
                initializePassageInteractions();
            } else if (pageName === 'overview') {
                initializeHeatmap();
            }
        });
}

function updateActiveNav(pageName) {
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.classList.remove('active');
        const onclick = link.getAttribute('onclick');
        if (onclick && onclick.includes(pageName)) {
            link.classList.add('active');
        }
    });
}

// 显示答案和高亮证据
function showAnswerAndEvidence(num) {
    const numStr = num.toString();
    const questionDiv = document.querySelector(`[data-question="${numStr}"].question, [data-question="${numStr}"].cloze-question`);
    if (questionDiv) {
        const correctOpt = questionDiv.querySelector('.option[data-correct="true"], .cloze-option[data-correct="true"]');
        if (correctOpt) correctOpt.classList.add('correct');
        const ansText = questionDiv.querySelector('.answer-text');
        if (ansText) ansText.classList.add('correct');
    }
    
    // 查找所有匹配的证据（支持逗号分隔）
    const allEvidences = document.querySelectorAll('[data-evidence]');
    allEvidences.forEach(el => {
        const evidenceNums = el.dataset.evidence.split(',').map(n => n.trim());
        if (evidenceNums.includes(numStr)) {
            el.classList.add('highlighted');
        }
    });
}

// 重置题目
function resetQuestion(num) {
    const numStr = num.toString();
    const questionDiv = document.querySelector(`[data-question="${numStr}"].question, [data-question="${numStr}"].cloze-question`);
    if (questionDiv) {
        const correctOpt = questionDiv.querySelector('.option.correct, .cloze-option.correct');
        if (correctOpt) correctOpt.classList.remove('correct');
        const ansText = questionDiv.querySelector('.answer-text.correct');
        if (ansText) ansText.classList.remove('correct');
    }
    const allEvidences = document.querySelectorAll('[data-evidence]');
    allEvidences.forEach(el => {
        const evidenceNums = el.dataset.evidence.split(',').map(n => n.trim());
        if (evidenceNums.includes(numStr)) {
            el.classList.remove('highlighted');
        }
    });
}

// 清除所有高亮
function clearAllHighlights() {
    document.querySelectorAll('.option.correct, .cloze-option.correct, .answer-text.correct, .highlighted').forEach(el => {
        el.classList.remove('correct', 'highlighted');
    });
    document.querySelectorAll('.transcript-item').forEach(t => t.classList.remove('active'));
    Object.keys(questionStates).forEach(k => questionStates[k] = 0);
}

// 章节交互初始化
function initializeSectionInteractions(start, end) {
    for (let i = start; i <= end; i++) questionStates[i] = 0;

    document.querySelectorAll('.question-number, .cloze-number').forEach(btn => {
        btn.addEventListener('click', function() {
            const questionDiv = this.closest('.question, .cloze-question');
            const qNum = questionDiv.dataset.question;
            
            if (questionStates[qNum] === 0) {
                clearAllHighlights();
                showAnswerAndEvidence(qNum);
                questionStates[qNum] = 1;

                // 查找目标：优先查找原文证据标签，其次查找完型空格，最后查找听力文本项
                let target = null;
                const allEvidences = document.querySelectorAll('[data-evidence]');
                for (let el of allEvidences) {
                    if (el.dataset.evidence.split(',').map(n => n.trim()).includes(qNum)) {
                        target = el;
                        break;
                    }
                }
                
                if (!target) {
                    target = document.querySelector(`.blank[data-question="${qNum}"]`);
                }
                
                if (!target) {
                    target = document.querySelector(`.transcript-item[data-question*="${qNum}"]`);
                }

                if (target) {
                    const transcriptItem = target.closest('.transcript-item');
                    if (transcriptItem) transcriptItem.classList.add('active');
                    
                    setTimeout(() => {
                        target.scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'center',
                            inline: 'nearest'
                        });
                        
                        // 如果是空格，添加一个呼吸灯效果提醒用户
                        if (target.classList.contains('blank')) {
                            target.style.transition = 'all 0.3s ease';
                            target.style.boxShadow = '0 0 15px #667eea';
                            target.style.transform = 'scale(1.2)';
                            setTimeout(() => {
                                target.style.boxShadow = '';
                                target.style.transform = '';
                            }, 1000);
                        }
                    }, 100);
                }
            } else {
                resetQuestion(qNum);
                questionStates[qNum] = 0;
            }
        });
    });

    // 原文/空格点击联动
    document.querySelectorAll('.transcript-item, .blank').forEach(item => {
        item.addEventListener('click', function() {
            const qNums = (this.dataset.question || "").split(',');
            clearAllHighlights();
            if (this.classList.contains('transcript-item')) this.classList.add('active');
            qNums.forEach(num => {
                const n = num.trim();
                if (n) {
                    showAnswerAndEvidence(n);
                    questionStates[n] = 1;
                }
            });
        });
    });
}

function initializeGrammarInteractions(start, end) {
    const prompt = document.getElementById('grammar-prompt');

    document.querySelectorAll('.grammar-question .question-number').forEach(btn => {
        btn.onclick = () => {
            const qNum = btn.closest('.grammar-question').dataset.question;
            const targetBox = document.querySelector(`.answers-section [data-answer="${qNum}"]`);
            
            if (!targetBox) return;

            // 隐藏初始提示
            if (prompt) prompt.style.display = 'none';

            // 隐藏其他所有答案盒，仅操作当前点击的
            const allBoxes = document.querySelectorAll('.grammar-answer-box');
            allBoxes.forEach(box => {
                if (box === targetBox) {
                    const isCurrentlyVisible = window.getComputedStyle(box).display === 'block';
                    box.style.display = isCurrentlyVisible ? 'none' : 'block';
                    if (box.style.display === 'block') {
                        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                } else {
                    box.style.display = 'none';
                }
            });

            // 如果所有盒都隐藏了，重新显示提示（可选）
            const anyVisible = Array.from(allBoxes).some(b => b.style.display === 'block');
            if (!anyVisible && prompt) prompt.style.display = 'flex';
        };
    });
}

function initializePassageInteractions() {
    // 空格点击切换答案显示
    document.querySelectorAll('.grammar-blank').forEach(blank => {
        blank.onclick = () => blank.classList.toggle('show-answer');
    });
    
    // 题号按钮点击交互
    document.querySelectorAll('.question-number').forEach(btn => {
        btn.onclick = () => {
            const qNum = btn.closest('.grammar-question').dataset.question;
            const blank = document.querySelector(`.grammar-blank[data-question="${qNum}"]`);
            const answerDiv = btn.closest('.grammar-question').querySelector('.grammar-answer');
            
            if (blank) {
                // 显示空格答案
                blank.classList.add('show-answer');
                
                // 滚动到对应空格并添加高亮效果
                setTimeout(() => {
                    blank.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'center',
                        inline: 'nearest'
                    });
                    
                    // 添加呼吸灯效果提醒用户
                    blank.style.transition = 'all 0.3s ease';
                    blank.style.boxShadow = '0 0 15px #4CAF50';
                    blank.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        blank.style.boxShadow = '';
                        blank.style.transform = '';
                    }, 1000);
                }, 100);
            }
            
            // 切换右侧答案显示
            if (answerDiv) {
                answerDiv.classList.toggle('show');
            }
        };
    });
}

function initializeResizer() {
    const resizer = document.querySelector('.resizer');
    if (!resizer) return;
    const leftSide = document.querySelector('.questions-section');
    const container = document.querySelector('.page-wrapper');
    let isResizing = false;
    resizer.addEventListener('mousedown', (e) => {
        isResizing = true;
        document.body.style.cursor = 'col-resize';
        e.preventDefault();
    });
    document.addEventListener('mousemove', (e) => {
        if (!isResizing) return;
        const leftWidth = e.clientX - container.getBoundingClientRect().left;
        const percent = (leftWidth / container.offsetWidth) * 100;
        if (percent > 20 && percent < 80) leftSide.style.flex = `0 0 ${percent}%`;
    });
    document.addEventListener('mouseup', () => {
        isResizing = false;
        document.body.style.cursor = '';
    });
}

function showExplanation(num) {
    const modal = document.getElementById('modal');
    const header = document.getElementById('modal-header');
    const body = document.getElementById('modal-body');
    if (explanations[num]) {
        header.innerHTML = `第 ${num} 题解析`;
        body.innerHTML = explanations[num];
        modal.classList.add('show');
    }
}

function initializeHeatmap() {
    const grid = document.getElementById('heatmap-grid');
    if (!grid) return;
    for (let i = 1; i <= 85; i++) {
        const cell = document.createElement('div');
        cell.className = 'heatmap-cell';
        cell.textContent = i;
        cell.style.background = '#f3f4f6';
        grid.appendChild(cell);
    }
}

document.addEventListener('click', (e) => {
    const modal = document.getElementById('modal');
    if (modal && (e.target.className === 'close' || e.target === modal)) {
        modal.classList.remove('show');
    }
});

function changeFontSize(action) {
    if (action === 'increase' && currentFontSize < 24) currentFontSize += 2;
    else if (action === 'decrease' && currentFontSize > 12) currentFontSize -= 2;
    document.getElementById('pageContainer').style.fontSize = currentFontSize + 'px';
}

function changeBackground(color) {
    document.body.style.background = color;
    document.body.style.backgroundAttachment = 'fixed';
}