export interface IBase {
    /**
     * Memos 版本号
     */
    version: number,
    /**
     * 服务器地址
     */
    host: string,
    /**
     * 授权码
     */
    token: string,
    /**
     * 同步方案
     */
    syncPlan: number,
    /**
     * Daily Notes 写入方式
     */
    dailyNotesMode?: string,
    /**
     * 笔记本
     */
    notebook: string,
    /**
     * 文档路径
     */
    docPath: string,
    /**
     * 是否使用模板
     */
    useTemplate: boolean,
    /**
     * 资源保存路径
     */
    resourceSavePath,
    /**
     * 排序
     */
    memosSort: number
    /**
     * 检查可同步的数据
     */
    checkSyncMemos: number
}

export interface IAdvanced {
    /**
     * 格式化标题时间
     */
    formatDataTime: string;
    /**
     * 是否显示创建时间
     */
    showCreateTime: boolean;
    /**
     * 是否识别超链接
     */
    isHandleHref: boolean,
    /**
     * 是否识别双向链接
     */
    isHandleBacklinks: boolean,
    /**
     * 是否处理视频资源
     */
    isHandleVideo: boolean,
    /**
     * 支持优化的视频格式
     */
    videoFormats: string
    /**
     * 是否增加统一上级标签
     */
    isSuperLabel: boolean,
    /**
     * 上级标签名称
     */
    labelName: string,
}

export interface IFilter {
    /**
     * 上次同步时间
     */
    lastSyncTime: string,
    /**
     * 下一次同步使用全量模式（同步完成后自动恢复为增量）
     */
    forceFullSync: boolean,
    /**
     * 标签过滤模式
     */
    tagFilterMode: number,
    /**
     * 标签列表
     */
    tagList: string,
}

export interface IDebug {
    /**
     * 是否开启调试模式
     */
    isDebug: boolean,
    /**
     * 是否自动更新上次同步时间
     */
    isAutoUpdateTime: boolean
}

export interface IImgbed {
    /**
     * 是否启用图床
     */
    enabled: boolean,
    /**
     * 图床上传地址（同步时上传资源用，需为思源可直达的地址）
     */
    uploadUrl: string,
    /**
     * 外链访问地址（写入文档的链接前缀，留空则与上传地址相同）
     */
    publicUrl: string,
    /**
     * 图床访问令牌（可选）
     */
    token: string,
    /**
     * 上传至图床的资源类型
     */
    resourceTypes: string[],
    /**
     * 自定义文件后缀名（分号分隔）
     */
    customExtensions: string,
    /**
     * 已上传资源的持久化映射：resource.name -> 图床外链（全量重建时复用，避免重复上传）
     */
    links: Record<string, string>,
}

export interface IConfig {
    base: IBase,
    advanced: IAdvanced,
    filter: IFilter,
    debug: IDebug,
    imgbed: IImgbed
}