# CampusBook - 校园二手书交易平台

## 项目简介
校园二手书交易平台，为高校学生提供便捷、安全的二手书籍交易渠道。

## 技术栈

### 前端
- Vue 3 + TypeScript + Vite
- Pinia (状态管理) + Vue Router (路由)
- Element Plus (UI组件库)
- Axios (HTTP请求)

### 后端
- Java 17 + Spring Boot 3.2 + Spring Cloud 2023.x
- MyBatis-Plus 3.5 (ORM)
- MySQL 8.0 (主数据库)
- Redis 7.0 (缓存/会话)
- MongoDB 6.0 (日志/聊天)
- RabbitMQ 3.12 (消息队列)
- MinIO (对象存储)
- Nacos 2.3 (服务注册/配置中心)
- JWT (身份认证)

### 项目结构
```
CampusBook/
├── campusbook-gateway/          # API网关
├── campusbook-auth/             # 认证服务 (:8001)
├── campusbook-user/             # 用户服务 (:8001)
├── campusbook-book/             # 书籍服务 (:8002)
├── campusbook-order/            # 订单服务 (:8003)
├── campusbook-message/          # 消息服务 (:8004)
├── campusbook-admin/            # 管理后台服务
├── campusbook-common/           # 公共模块
├── campusbook-frontend/         # 前端Web应用
├── campusbook-admin-ui/         # 管理后台前端
├── sql/                         # 数据库脚本
└── docs/                        # 项目文档
```

## 编码规范

### 通用规范
- 代码注释使用中文
- 类名使用 PascalCase，方法名和变量名使用 camelCase
- 常量使用 UPPER_SNAKE_CASE
- 数据库表名和字段名使用 snake_case
- API路径使用 kebab-case
- 每个方法必须有 Javadoc 注释（后端）或 JSDoc 注释（前端）
- 严禁提交硬编码的密码、密钥等敏感信息

### 后端规范 (Java / Spring Boot)
- 遵循阿里巴巴 Java 开发手册
- Controller 只做参数校验和转发，不包含业务逻辑
- Service 层处理核心业务逻辑
- Mapper 层只做数据访问，复杂查询使用 XML 映射文件
- 统一使用 Result<T> 作为接口返回类型
- 统一异常处理：使用 @RestControllerAdvice + 自定义业务异常
- 实体类使用 Lombok 简化代码
- 接口参数校验使用 Jakarta Validation 注解
- 日志使用 Slf4j + Logback，禁止使用 System.out.println
- 配置文件使用 Nacos 管理，本地 bootstrap.yml 只保留 Nacos 地址

### 前端规范 (Vue 3 / TypeScript)
- 组件文件使用 PascalCase 命名：`BookDetail.vue`
- 组合式 API (Composition API) + `<script setup>` 语法
- TypeScript 严格模式，禁止使用 any（除非必要且注释说明）
- 样式使用 SCSS，遵循 BEM 命名规范
- API 请求统一封装在 `src/api/` 目录下
- 类型定义统一放在 `src/types/` 目录下
- 组件按功能模块组织在 `src/views/` 和 `src/components/` 下
- 路由定义在 `src/router/` 下，按模块拆分

### 数据库规范
- 表名添加业务前缀：`cb_user`、`cb_book`、`cb_order` 等
- 主键统一使用 BIGINT，雪花算法生成
- 必须包含 created_at 和 updated_at 字段
- 逻辑删除使用 deleted 字段（TINYINT，0未删除 1已删除）
- 索引命名：`idx_表名_字段名`，唯一索引：`uk_表名_字段名`
- SQL 关键字大写

### API 规范
- RESTful 风格，基础路径 `/api/v1`
- 统一响应格式：
```json
{
  "code": 200,
  "message": "success",
  "data": {},
  "timestamp": 1709251200000
}
```
- 认证接口：POST /auth/login, POST /auth/register, POST /auth/logout
- 需要认证的接口在 Header 中携带 `Authorization: Bearer <token>`
- 分页接口统一使用 page（页码，从1开始）和 size（每页条数）参数

## 业务规则

### 用户模块
- 注册时学号必须唯一，密码使用 BCrypt 加密
- 实名认证需要上传学生证/校园卡照片
- 用户信用分初始为 100 分，交易完成后根据评价调整
- 用户状态：0-禁用，1-正常

### 书籍模块
- 书籍状态：0-下架，1-在售，2-已售
- 书籍成色等级：6-10成新
- 发布书籍时必须上传至少1张图片，最多9张
- ISBN 为可选字段，填写时需校验格式（13位数字）
- 书籍价格不能超过原价

### 订单模块
- 订单状态流转：待付款(0) → 待发货(1) → 待收货(2) → 已完成(3)
- 取消订单：待付款状态可取消，取消后书籍恢复在售
- 订单超时：待付款订单30分钟未支付自动取消
- 评价：订单完成后7天内可评价，逾期不可评价

### 消息模块
- 系统通知自动推送，用户不可删除
- 聊天记录保存在 MongoDB 中
- 未读消息数实时更新

## Git 规范
- 分支命名：feature/模块名-功能描述，如 `feature/book-search`
- 修复分支：fix/bug描述，如 `fix/order-timeout`
- Commit 信息格式：`[模块] 类型: 描述`，如 `[Book] feat: 添加ISBN搜索功能`
- 类型：feat(新功能), fix(修复), refactor(重构), docs(文档), style(格式), test(测试), chore(构建)

## 构建与运行命令

### 后端
```bash
# 编译整个项目
mvn clean package -DskipTests

# 启动单个服务
mvn spring-boot:run -pl campusbook-user

# 运行测试
mvn test
```

### 前端
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 代码检查
npm run lint

# 类型检查
npm run type-check
```

## 安全要求
- 所有密码使用 BCrypt 加密存储
- JWT Token 有效期 2 小时，Refresh Token 有效期 7 天
- 接口必须做参数校验，防止非法输入
- 文件上传限制大小（图片最大 5MB），校验文件类型
- SQL 使用预编译语句，防止 SQL 注入
- 前端对用户输入进行转义，防止 XSS 攻击
