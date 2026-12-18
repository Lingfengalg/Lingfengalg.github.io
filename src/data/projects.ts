/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "mars-platform",
		title: "MARS · 智能收纳",
		summary: "北邮雏雁计划团队项目，验证柜格尺寸、布局规划与人工复核。",
		category: "application",
		phase: "building",
		technologies: ["Python", "三维重建"],
		repository: "https://github.com/Lingfengalg/mars-platform",
	},
	{
		key: "math-analysis-workbench",
		title: "析知 · 数学分析",
		summary: "协作开发知识导航、绘图和抽题复习。",
		category: "learning",
		phase: "shipped",
		technologies: ["TypeScript", "数学分析"],
		repository: "https://github.com/Lingfengalg/math-analysis-workbench",
	},
	{
		key: "linear-algebra-workbench",
		title: "线性代数工作台",
		summary: "把 32 讲课程和 353 道题按先修关系串起来。",
		category: "learning",
		phase: "shipped",
		technologies: ["TypeScript", "线性代数"],
		repository: "https://github.com/Lingfengalg/linear-algebra-workbench",
	},
	{
		key: "bupt-sxjm-tutorial",
		title: "数学模型与数学实验",
		summary: "北邮课程 14 章精讲，含预渲染公式。",
		category: "learning",
		phase: "shipped",
		technologies: ["HTML", "KaTeX"],
		repository: "https://github.com/Lingfengalg/bupt-sxjm-tutorial",
	},
	{
		key: "MemoFlow",
		title: "MemoFlow",
		summary: "渐进阅读、PDF 伴读与离线多端同步。",
		category: "application",
		phase: "shipped",
		technologies: ["TypeScript", "FSRS-6"],
		repository: "https://github.com/Lingfengalg/MemoFlow",
	},
	{
		key: "MemoFlow-SiYuan",
		title: "MemoFlow 思源版",
		summary: "在思源笔记中进行公式挖空和图片遮挡复习。",
		category: "application",
		phase: "shipped",
		technologies: ["思源笔记", "FSRS-6"],
		repository: "https://github.com/Lingfengalg/MemoFlow-SiYuan",
	},
	{
		key: "ai-storage-assistant",
		title: "AI 收纳辅助系统",
		summary: "收纳规划、三维预览与物品取还记录原型。",
		category: "application",
		phase: "shipped",
		technologies: ["Python", "空间规划"],
		repository: "https://github.com/Lingfengalg/ai-storage-assistant",
	},
	{
		key: "local-score-desk",
		title: "本地记录工作台",
		summary: "浏览器端登记、核对与导出成绩和活动记录。",
		category: "application",
		phase: "shipped",
		technologies: ["HTML"],
		repository: "https://github.com/Lingfengalg/local-score-desk",
	},
	{
		key: "Lingfengalg.github.io",
		title: "个人博客",
		summary: "基于 Shirone 定制的中文博客。",
		category: "application",
		phase: "shipped",
		technologies: ["Astro", "Svelte"],
		repository: "https://github.com/Lingfengalg/Lingfengalg.github.io",
	},
	{
		key: "byrdocs-neowiki",
		title: "BYR Docs 真题维基",
		summary: "收藏的社区真题维基分支，非个人原创。",
		category: "learning",
		phase: "shipped",
		technologies: ["北邮", "社区资料"],
		repository: "https://github.com/Lingfengalg/byrdocs-neowiki",
	},

	{
		key: "studyos",
		title: "StudyOS",
		summary:
			"桌面优先的综合学习系统，整合学习仪表盘、AI 助手、错题整理、成绩分析与复盘计划。",
		category: "application",
		phase: "building",
		technologies: ["Flutter", "Dart", "Python", "FastAPI", "SQLite"],
		icon: "material-symbols:school-outline-rounded",
		featured: true,
		repository: "https://github.com/Lingfengalg/StudyOS",
		year: "2026",
	},
	{
		key: "bupt-scs-courses",
		title: "BUPT SCS 选修课指北",
		summary: "收藏的北邮选修课资料分支，原作归上游社区。",
		category: "learning",
		phase: "shipped",
		technologies: ["北京邮电大学", "课程资料", "开源协作"],
		icon: "material-symbols:menu-book-outline-rounded",
		repository: "https://github.com/Lingfengalg/BUPT-SCS-Courses",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
