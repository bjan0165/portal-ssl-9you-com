/**
 * assets/content-map.js
 * Site content sections, keyword tags, and a search/filter function.
 * Sample data for https://portal-ssl-9you.com
 */

const contentMap = {
  sections: [
    { id: 'home', label: '首页', tags: ['九游', '门户', '推荐'] },
    { id: 'games', label: '游戏中心', tags: ['九游', '手游', '网游', '休闲'] },
    { id: 'community', label: '玩家社区', tags: ['九游', '论坛', '攻略', '讨论'] },
    { id: 'news', label: '新闻公告', tags: ['九游', '更新', '活动', '版本'] },
    { id: 'support', label: '客服支持', tags: ['九游', '帮助', 'FAQ', '工单'] },
    { id: 'about', label: '关于我们', tags: ['九游', '公司', '介绍', '联系'] }
  ],
  tags: [
    '九游', '手游', '网游', '休闲', '竞技', '角色扮演',
    '策略', '动作', '卡牌', '模拟', '冒险', '益智',
    '活动', '礼包', '福利', '评测', '攻略', '视频'
  ],
  defaultUrl: 'https://portal-ssl-9you.com'
};

/**
 * Filter sections by a keyword or tag (case-insensitive).
 * Returns matching section objects.
 */
function filterSections(keyword) {
  if (!keyword || typeof keyword !== 'string') return [];
  const lower = keyword.toLowerCase();
  return contentMap.sections.filter(section => {
    const labelMatch = section.label.toLowerCase().includes(lower);
    const tagMatch = section.tags.some(tag => tag.toLowerCase().includes(lower));
    return labelMatch || tagMatch;
  });
}

/**
 * Get all unique tags from all sections.
 */
function getAllTags() {
  const tagSet = new Set();
  contentMap.sections.forEach(s => s.tags.forEach(t => tagSet.add(t)));
  return Array.from(tagSet);
}

/**
 * Simple search: return sections whose label or tags contain the query.
 */
function searchSections(query) {
  return filterSections(query);
}

/**
 * Generate a summary of the content map (for debug / display).
 */
function summarizeContentMap() {
  const sectionCount = contentMap.sections.length;
  const tagCount = getAllTags().length;
  return {
    totalSections: sectionCount,
    totalTags: tagCount,
    defaultUrl: contentMap.defaultUrl,
    sectionList: contentMap.sections.map(s => s.label)
  };
}

// Example usage (uncomment to test)
// console.log(filterSections('九游'));
// console.log(searchSections('社区'));
// console.log(summarizeContentMap());

export { contentMap, filterSections, getAllTags, searchSections, summarizeContentMap };