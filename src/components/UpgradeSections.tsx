import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山導航進階是交叉驗證：位置、方向、地形、路線四者互相吻合。GPX 是參考不是命令，軌跡是別人留下的資料，地形才是現場。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>有看到路線，不等於知道自己現在在哪裡。</li>
<li>偏離軌跡不要立刻切回，更不要穿越危險地形接軌。</li>
<li>迷路地圖跟 GPS 都不盲信，先停止移動確認位置。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：軌跡是參考，地形才是現場</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">看到路線不等於知道位置</h4><p className="text-sm text-slate-300 leading-relaxed">最常出錯是把有看到路線誤認為知道現在在哪。只看軌跡線不確認地形、只看位置不確認方向、岔路跟路跡走不核對地圖，都會出事。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">GPX 是參考不是命令</h4><p className="text-sm text-slate-300 leading-relaxed">行前檢查路線岔路、標記營地水源撤退點、對照地形用。不盲目跟別人 GPX、不把舊軌跡當現況、不為接軌穿越危險地形。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">地圖 GPS 都不盲信</h4><p className="text-sm text-slate-300 leading-relaxed">地圖告訴地形，GPS 告訴定位，交叉比對。GPS 說在稜線眼前卻是溪谷，就不能只信螢幕。先停、確認座標品質、對照地形、回想最後正確位置。</p></div>
</div>
</div>
</section>);
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'登山導航進階最常出錯的是什麼？',a:<>把有看到路線誤認為知道現在在哪。位置、方向、地形、路線四者必須互相吻合。延伸閱讀：<a className={linkCls} href="/chapter03/">登山地圖與導航</a>。</>},
{q:'GPX 軌跡怎麼用才正確？',a:<>行前檢查路線岔路、標記營地水源撤退點、對照地形。GPX 是參考不是命令，舊軌跡不代表現況。延伸閱讀：<a className={linkCls} href="/chapter13/">GPX 教學</a>。</>},
{q:'偏離 GPX 軌跡要立刻切回去嗎？',a:<>不要。先停下確認位置方向地形，不要為接軌穿越危險地形。軌跡是參考，地形才是現場。</>},
{q:'迷路時地圖跟 GPS 先信哪個？',a:<>都不盲信，交叉比對。先停止盲目移動，確認座標品質，對照地形特徵，回想最後正確位置。延伸閱讀：<a className={linkCls} href="/chapter26/">登山迷路怎麼辦</a>。</>},
{q:'等高線怎麼判讀地形？',a:<>等高線密是陡、疏是緩，V 型指向高處是溪谷、指向低處是稜線。對照高度稜線溪谷山頭關係定位。</>},
{q:'離線地圖沒有等高線可以嗎？',a:<>不可以。沒有等高線看不出陡緩與地形，只會看有沒有在路徑上，是常見錯誤。出發前下載含等高線離線地圖並測試。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山導航進階常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括國家公園署入園規定、警政署入山申請、中央氣象署氣象預報與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter03/">登山地圖與導航</a>、<a className={linkCls} href="/chapter13/">GPX 教學</a>、<a className={linkCls} href="/chapter26/">登山迷路怎麼辦</a>。</p>
</div>
</div>
</section>);
