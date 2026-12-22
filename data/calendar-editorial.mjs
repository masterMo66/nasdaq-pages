// Daily maintenance edits this file only after reading the cited official pages.
export const CALENDAR_REVIEW={verifiedAt:'2026-10-15',cadence:'每天北京时间 09:00 核对；不是实时推送。',types:{
 STRATEGY:{summary:'美联储官方日历列示的货币政策策略会议，按美东日期标记；未核实具体时刻或利率决议安排。',overviewSource:'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm'},
 CPI:{summary:'衡量美国城市消费者购买商品和服务的价格变化。报告同时公布总体 CPI 与剔除食品、能源后的核心 CPI，需区分环比、同比与季调口径。',overviewSource:'https://www.bls.gov/news.release/cpi.nr0.htm'},
 NFP:{summary:'就业报告结合企业调查和家庭调查，公布非农就业变动、失业率、工时与工资。不同指标来自不同调查，前两个月的就业人数可能修订。',overviewSource:'https://www.bls.gov/news.release/empsit.nr0.htm'},
 PPI:{summary:'衡量美国国内生产者销售商品和服务所得价格的变化。重点区分最终需求、商品和服务分项，不把 PPI 与消费者物价指数等同。',overviewSource:'https://www.bls.gov/ppi/'},
 JOLTS:{summary:'职位空缺与劳动力流动调查公布职位空缺、招聘、主动离职和裁员等数据，为就业报告补充劳动力供需信息。',overviewSource:'https://www.bls.gov/jlt/'},
 PCE:{summary:'个人收入与支出报告包含收入、消费支出及 PCE 价格指数。总体和核心 PCE 的环比、同比口径应分别阅读，历史值可能修订。',overviewSource:'https://www.bea.gov/data/personal-consumption-expenditures-price-index'},
 GDP:{summary:'衡量美国境内最终商品和服务的产出。季度实际 GDP 的美国头条增速通常采用季调年化环比；初值、二次和三次估计应分别辨认。',overviewSource:'https://www.bea.gov/data/gdp/gross-domestic-product'},
 FOMC:{summary:'联邦公开市场委员会公布政策声明和利率决定。带经济预测的会议还发布经济预测摘要与点阵图；日程不代表已确定的政策结果。',overviewSource:'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm'},
 PRESS:{summary:'政策决定后的记者会用于说明委员会判断并回答记者提问。通常在美东 14:30 左右开始，实际开始时间以该次官方直播安排为准。',overviewSource:'https://www.federalreserve.gov/newsevents/pressreleases/monetary20130313a.htm'},
 MIDTERMS:{summary:'2026 年美国联邦普选投票日，涉及国会席位等选举。各州投票截止、计票和认证进度不同，不能将投票日理解为全国统一公布结果的时间。',overviewSource:'https://www.fec.gov/introduction-campaign-finance/election-results-and-voting-information/'}
},events:{
 ...Object.fromEntries(['FOMC-2027-11-17','PRESS-2027-11-17','STRATEGY-2027-10-26','STRATEGY-2027-10-27'].map(id=>[id,{verifiedAt:'2026-12-22'}])),
 'PPI-2026-12-15':{verifiedAt:'2026-12-20',resultSummary:'2026 年 11 月最终需求 PPI 季调环比下降 0.1%，未季调同比上涨 5.7%。剔除食品、能源与贸易服务的最终需求指数环比上涨 0.4%，同比上涨 4.9%；该口径不等同于仅剔除食品和能源。本条为 12 月 15 日发布版本，后续可能修订。',resultSource:'https://www.bls.gov/news.release/archives/ppi_12152026.htm',resultVerifiedAt:'2026-12-20'},
 'FOMC-2026-12-09':{verifiedAt:'2026-12-12',resultSummary:'12 月 9 日 FOMC 决定将联邦基金利率目标区间上调 25 个基点至 4.00%–4.25%，表决为 12 票赞成、0 票反对。声明表示通胀仍然偏高，并继续维持银行体系充裕准备金。本条为该次政策决定，不是未来利率预测。',resultSource:'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm',resultVerifiedAt:'2026-12-12'},
 'CPI-2026-12-10':{verifiedAt:'2026-12-12',resultSummary:'2026 年 11 月总体 CPI 季调环比下降 0.1%，未季调同比上涨 3.7%；剔除食品和能源的核心 CPI 季调环比上涨 0.2%，未季调同比上涨 2.9%。本条记录 12 月 10 日官方发布口径，统计期为 11 月，不含市场预期。',resultSource:'https://www.bls.gov/news.release/archives/cpi_12102026.htm',resultVerifiedAt:'2026-12-12'},
 'NFP-2026-12-04':{verifiedAt:'2026-12-07',resultSummary:'2026 年 11 月非农就业人数减少 0.6 万，BLS 描述为基本持平；失业率为 4.0%。私人部门平均时薪环比增长 0.2%、同比增长 3.0%。本条记录 12 月 4 日该次发布口径，后续就业人数可能修订。',resultSource:'https://www.bls.gov/news.release/archives/empsit_12042026.htm',resultVerifiedAt:'2026-12-07'},
 'JOLTS-2026-12-01':{verifiedAt:'2026-12-07',resultSummary:'2026 年 10 月季调职位空缺为 773.9 万，空缺率为 4.6%；招聘 536.5 万，总离职 520.2 万。职位空缺为月末存量，招聘和离职为全月流量。本条为 12 月 1 日发布的初值，后续可能修订。',resultSource:'https://www.bls.gov/news.release/archives/jolts_12012026.htm',resultVerifiedAt:'2026-12-07'},
 ...Object.fromEntries('01-28 02-25 03-31 04-29 05-27 06-25 07-29 08-25 09-30 10-28 11-24 12-22'.split(' ').flatMap(date=>['PCE','GDP'].map(type=>[type+'-2027-'+date,{verifiedAt:'2026-11-30'}]))),
 'GDP-2026-11-25':{verifiedAt:'2026-11-30',resultSummary:'2026 年第三季度实际 GDP 二次估计为季调年化环比增长 4.3%，较初值上修 0.9 个百分点。此为年化环比口径，不是同比增速；本条记录 11 月 25 日发布版本，后续仍可能修订。',resultSource:'https://www.bea.gov/news/2026/gdp-second-estimate-and-corporate-profits-3rd-quarter-2026',resultVerifiedAt:'2026-11-30'},
 'PCE-2026-11-25':{verifiedAt:'2026-11-30',resultSummary:'2026 年 10 月总体 PCE 价格指数环比上涨 0.3%、同比上涨 3.8%；剔除食品和能源的核心 PCE 环比上涨 0.3%、同比上涨 3.3%。个人收入环比增长 0.7%，名义消费支出增长 0.3%。本条对应 11 月 25 日发布的月度报告，非 GDP 报告中的季度年化价格增速。',resultSource:'https://www.bea.gov/news/2026/personal-income-and-outlays-october-2026',resultVerifiedAt:'2026-11-30'},
 ...Object.fromEntries('01-05 02-02 03-09 03-30 05-04 06-02 06-29 08-03 08-31 10-05 11-02 12-01'.split(' ').map(date=>['JOLTS-2027-'+date,{verifiedAt:'2026-11-15'}])),
 'CPI-2026-11-10':{verifiedAt:'2026-11-15',resultSummary:'2026 年 10 月总体 CPI 季调环比上涨 0.4%，剔除食品和能源的核心 CPI 季调环比上涨 0.3%。本条记录 11 月 10 日官方发布口径；未补入未经核实的同比数值或市场预期。',resultSource:'https://www.bls.gov/news.release/archives/cpi_11102026.htm',resultVerifiedAt:'2026-11-15'},
 'PPI-2026-11-13':{verifiedAt:'2026-11-15',resultSummary:'2026 年 10 月最终需求 PPI 季调环比上涨 0.3%，未季调同比上涨 6.5%。剔除食品、能源与贸易服务的最终需求指数环比上涨 0.5%，同比上涨 4.9%；该口径不等同于仅剔除食品和能源。本条为 11 月 13 日该次官方发布，后续可能修订。',resultSource:'https://www.bls.gov/news.release/archives/ppi_11132026.htm',resultVerifiedAt:'2026-11-15'},
 'NFP-2026-11-06':{verifiedAt:'2026-11-08',resultSummary:'2026 年 10 月非农就业人数增加 16.5 万，失业率为 4.1%。8 月和 9 月新增就业人数合计上修 8.4 万；本条记录 11 月 6 日该次官方发布口径，后续仍可能修订。',resultSource:'https://www.bls.gov/news.release/archives/empsit_11062026.htm',resultVerifiedAt:'2026-11-08'},
 'JOLTS-2026-11-03':{verifiedAt:'2026-11-08',resultSummary:'2026 年 9 月季调职位空缺为 752.3 万，空缺率为 4.5%；招聘 540.2 万，总离职 531.9 万。职位空缺统计月末存量，招聘和离职统计全月流量，不能混作同一口径。本条为 11 月 3 日发布的初值，后续可能修订。',resultSource:'https://www.bls.gov/news.release/archives/jolts_11032026.htm',resultVerifiedAt:'2026-11-08'},
 'PPI-2026-10-15':{verifiedAt:'2026-10-16',resultSummary:'2026 年 9 月最终需求 PPI 季调环比上涨 1.3%，未季调同比上涨 6.3%。剔除食品、能源与贸易服务的最终需求指数环比上涨 0.5%，同比上涨 5.0%；该口径不等同于仅剔除食品和能源。本条记录该次官方发布，后续可能修订。',resultSource:'https://www.bls.gov/news.release/archives/ppi_10152026.htm',resultVerifiedAt:'2026-10-16'},
 'CPI-2026-10-14':{resultSummary:'2026 年 9 月总体 CPI 季调环比上涨 0.6%，未季调同比上涨 3.7%；核心 CPI 季调环比上涨 0.3%，未季调同比上涨 2.6%。这是官方公布值，不包含市场预期或涨跌判断。',resultSource:'https://www.bls.gov/news.release/archives/cpi_10142026.htm',resultVerifiedAt:'2026-10-15'},
 'NFP-2026-10-02':{resultSummary:'2026 年 9 月非农就业人数增加 2.9 万。官方同时将 7 月和 8 月新增就业合计下修 6 万；本条记录该次发布口径，后续仍可能修订。',resultSource:'https://www.bls.gov/news.release/archives/empsit_10022026.htm',resultVerifiedAt:'2026-10-15'}
}};
