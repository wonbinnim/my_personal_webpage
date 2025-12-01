# 📚 Personal Portfolio & Storage Platform

<div align="center">

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.3-brightgreen?style=for-the-badge&logo=spring-boot)
![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue?style=for-the-badge&logo=mysql)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker)
![Thymeleaf](https://img.shields.io/badge/Thymeleaf-Template-005F0F?style=for-the-badge&logo=thymeleaf)

**개인 포트폴리오 관리 및 파일 스토리지 통합 웹 애플리케이션**

[주요 기능](#-주요-기능) • [기술 스택](#-기술-스택) • [시작하기](#-시작하기) • [API 문서](#-api-문서) • [프로젝트 구조](#-프로젝트-구조)

</div>

---

## 🎯 프로젝트 소개

본 프로젝트는 **개인 포트폴리오를 효과적으로 관리하고 파일을 안전하게 저장**할 수 있는 풀스택 웹 애플리케이션입니다. 

Spring Boot 기반의 RESTful API와 Thymeleaf 템플릿 엔진을 활용하여 동적인 사용자 경험을 제공하며, Docker Compose를 통한 컨테이너화로 쉽고 빠른 배포가 가능합니다.

### ✨ 핵심 가치

- 🎨 **포트폴리오 통합 관리**: 프로필, 프로젝트, 연락처 정보를 한 곳에서 체계적으로 관리
- 📦 **파일 스토리지 시스템**: 다양한 형식의 파일 업로드/다운로드/미리보기 지원 (최대 100MB)
- 🔒 **보안 인증 시스템**: 관리자 전용 비밀번호 인증으로 데이터 보호
- 🐳 **완전 컨테이너화**: Docker Compose 기반 원클릭 배포
- 🌐 **다국어 지원 준비**: UTF-8 완벽 지원으로 한글 데이터 처리

---

## 🚀 주요 기능

### 1️⃣ 포트폴리오 관리
- ✏️ **프로필 CRUD**: 이름, 학력, 자기소개, GitHub, 이메일, 전화번호, 프로필 이미지 관리
- 🔐 **인증 시스템**: 비밀번호 기반 관리자 인증
- 📝 **프로젝트 관리**: 프로젝트 제목, 설명, 기간, GitHub 링크 등록 및 수정
- 🎯 **Validation**: Jakarta Validation을 통한 입력값 검증

### 2️⃣ 파일 스토리지
- 📤 **파일 업로드**: MultipartFile을 활용한 대용량 파일 업로드 (최대 100MB)
- 📥 **파일 다운로드**: 원본 파일명 유지 및 Content-Type 자동 설정
- 👁️ **미리보기 모드**: 브라우저 내 파일 미리보기 지원 (`preview=true`)
- 🗂️ **메타데이터 관리**: 파일명, 크기, 확장자, 업로드 날짜 자동 저장
- 🗑️ **파일 삭제**: 물리적 파일 및 DB 레코드 동시 삭제

### 3️⃣ UI/UX
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 최적화
- 🎨 **모던 인터페이스**: 직관적인 사용자 경험
- ⚡ **동적 콘텐츠**: JavaScript를 활용한 SPA 스타일 인터랙션

---

## 🛠 기술 스택

### Backend
| 기술 | 버전 | 용도 |
|------|------|------|
| **Spring Boot** | 3.5.3 | 애플리케이션 프레임워크 |
| **Spring Data JPA** | - | ORM 및 데이터 접근 계층 |
| **Hibernate** | - | JPA 구현체 |
| **Spring Validation** | - | 입력값 검증 |
| **Lombok** | - | 보일러플레이트 코드 최소화 |

### Frontend
| 기술 | 용도 |
|------|------|
| **Thymeleaf** | 서버 사이드 템플릿 엔진 |
| **HTML5/CSS3** | 마크업 및 스타일링 |
| **JavaScript (Vanilla)** | 동적 UI 구현 |

### Database
| 기술 | 버전 | 특징 |
|------|------|------|
| **MySQL** | 8.0 | 관계형 데이터베이스 |
| **MySQL Connector/J** | - | JDBC 드라이버 |

### DevOps & Tools
| 기술 | 용도 |
|------|------|
| **Docker** | 애플리케이션 컨테이너화 |
| **Docker Compose** | 멀티 컨테이너 오케스트레이션 |
| **Gradle** | 빌드 자동화 도구 |
| **Git** | 버전 관리 |

### Infrastructure
- **Multi-stage Docker Build**: 최적화된 이미지 생성
- **Volume Mapping**: 영구 데이터 저장 (업로드 파일 및 DB)
- **Container Networking**: 서비스 간 안전한 통신

---

## 📦 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────┐
│                      Client (Browser)                   │
│                   HTML/CSS/JavaScript                   │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP (Port 8080)
┌────────────────────┴────────────────────────────────────┐
│                  Spring Boot Application                │
│  ┌─────────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │ Controller  │→ │ Service  │→ │   Repository     │  │
│  │   Layer     │  │  Layer   │  │ (Spring Data JPA)│  │
│  └─────────────┘  └──────────┘  └──────────────────┘  │
│         │                               │               │
│         │ Thymeleaf                     │ JPA/Hibernate │
│         ↓                               ↓               │
│  ┌─────────────┐              ┌──────────────────┐    │
│  │  Templates  │              │  MySQL Database  │    │
│  │  (HTML)     │              │  (Port 3306)     │    │
│  └─────────────┘              └──────────────────┘    │
└─────────────────────────────────────────────────────────┘
         ↕ Volume Mapping
┌─────────────────────────────────────────────────────────┐
│          Host File System (Persistent Storage)          │
│         /app/upload  │  /app/storage  │  db-data        │
└─────────────────────────────────────────────────────────┘
```

---

## 🏗 프로젝트 구조

```
my_page/
├── 📁 src/main/java/com/example/my_page/
│   ├── MyPageApplication.java           # Spring Boot 메인 클래스
│   ├── 📂 config/
│   │   ├── GlobalControllerAdvice.java  # 전역 예외 처리
│   │   └── WebConfig.java               # 웹 설정
│   ├── 📂 controller/
│   │   ├── HomeController.java          # 홈 페이지 라우팅
│   │   ├── ProfileController.java       # 프로필 API
│   │   ├── ProjectController.java       # 프로젝트 API
│   │   └── StorageController.java       # 파일 스토리지 API
│   ├── 📂 domain/
│   │   ├── Navbar.java                  # 네비게이션 엔티티
│   │   ├── Profile.java                 # 프로필 엔티티
│   │   ├── Project.java                 # 프로젝트 엔티티
│   │   └── StoragedFile.java            # 파일 엔티티
│   ├── 📂 dto/
│   │   ├── ProfileUpdateDto.java        # 프로필 수정 DTO
│   │   └── ProjectUpdateDto.java        # 프로젝트 수정 DTO
│   ├── 📂 repository/
│   │   ├── NavbarRepository.java
│   │   ├── ProfileRepository.java
│   │   ├── ProjectRepository.java
│   │   └── StorageRepository.java
│   └── 📂 service/
│       └── (비즈니스 로직 계층)
│
├── 📁 src/main/resources/
│   ├── application.yml                  # 애플리케이션 설정
│   ├── data.sql                         # 초기 데이터 스크립트
│   ├── 📂 static/
│   │   ├── 📂 css/
│   │   │   ├── portfolio.css            # 포트폴리오 스타일
│   │   │   └── storage.css              # 스토리지 스타일
│   │   └── 📂 js/
│   │       ├── portfolio.js             # 포트폴리오 로직
│   │       └── storage.js               # 스토리지 로직
│   └── 📂 templates/
│       ├── portfolio.html               # 메인 포트폴리오 페이지
│       ├── portfolio_about.html         # 소개 페이지
│       ├── storage.html                 # 스토리지 페이지
│       ├── blog.html                    # 블로그 페이지
│       ├── contact.html                 # 연락처 페이지
│       └── 📂 fragments/
│           └── common.html              # 공통 템플릿 조각
│
├── 📄 build.gradle                      # Gradle 빌드 스크립트
├── 📄 Dockerfile                        # Docker 이미지 빌드 명세
├── 📄 docker-compose.yml                # 컨테이너 오케스트레이션
└── 📄 gradlew / gradlew.bat            # Gradle Wrapper
```

---

## 🚀 시작하기

### 1️⃣ 사전 요구사항

- **Docker** 20.10+ & **Docker Compose** 1.29+
- **Java 17** (로컬 개발 시)
- **Gradle 8.8** (로컬 개발 시)

### 2️⃣ Docker Compose로 실행 (권장)

```bash
# 1. 저장소 클론
git clone https://github.com/your-username/my_page.git
cd my_page

# 2. Docker Compose로 전체 스택 실행
docker-compose up -d

# 3. 애플리케이션 접속
# 브라우저에서 http://localhost:8080 접속

# 4. 컨테이너 로그 확인
docker-compose logs -f app

# 5. 종료
docker-compose down
```

**배포 완료!** 🎉 단 3줄의 명령어로 MySQL DB와 Spring Boot 앱이 자동 구성됩니다.

### 3️⃣ 로컬 개발 환경 설정

```bash
# 1. MySQL 설치 및 실행 (또는 Docker로 MySQL만 실행)
docker-compose up -d db

# 2. 데이터베이스 생성
mysql -u root -p
CREATE DATABASE mywebdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'pwb0101'@'localhost' IDENTIFIED BY '1234';
GRANT ALL PRIVILEGES ON mywebdb.* TO 'pwb0101'@'localhost';

# 3. application.yml 프로파일 변경
# spring.profiles.active: local로 설정

# 4. Gradle로 애플리케이션 실행
./gradlew bootRun

# 또는 IDE(IntelliJ IDEA/Eclipse)에서 실행
```

### 4️⃣ 빌드 및 테스트

```bash
# Gradle 빌드
./gradlew build

# 테스트 실행
./gradlew test

# JAR 파일 생성
./gradlew bootJar
# 생성 경로: build/libs/my_page-0.0.1-SNAPSHOT.jar

# JAR 파일 실행
java -jar build/libs/my_page-0.0.1-SNAPSHOT.jar
```

---

## 📡 API 문서

### 🔐 Profile API

#### 1. 인증
```http
POST /api/profile/auth
Content-Type: application/x-www-form-urlencoded

password=your_password
```

**Response**
```json
{
  "success": true,
  "message": "인증 성공"
}
```

#### 2. 프로필 수정
```http
POST /api/profile/update
Content-Type: multipart/form-data

name: 홍길동
education: 서울대학교 컴퓨터공학부
introduction: 안녕하세요...
github: https://github.com/username
email: example@email.com
phone: 010-1234-5678
image: (파일)
```

**Response**
```json
{
  "success": true,
  "message": "프로필 업데이트 성공",
  "profile": { ... }
}
```

---

### 📁 Project API

#### 1. 전체 프로젝트 조회
```http
GET /api/projects
```

**Response**
```json
[
  {
    "id": 1,
    "title": "포트폴리오 웹사이트",
    "content": "Spring Boot를 활용한...",
    "period": "2024.01 - 2024.03",
    "githubLink": "https://github.com/..."
  }
]
```

#### 2. 프로젝트 생성
```http
POST /api/projects/save
Content-Type: multipart/form-data

title: 프로젝트 제목 (필수)
content: 프로젝트 설명
period: 진행 기간
githubLink: GitHub 링크
```

#### 3. 프로젝트 수정
```http
POST /api/projects/update
Content-Type: multipart/form-data

id: 1
title: 수정된 제목
...
```

#### 4. 프로젝트 삭제
```http
POST /api/projects/delete/{id}
```

---

### 💾 Storage API

#### 1. 파일 업로드
```http
POST /api/storage/upload
Content-Type: multipart/form-data

file: (파일)
title: 파일 제목
```

**Response**
```json
{
  "success": true,
  "message": "파일업로드 성공",
  "file": {
    "id": 1,
    "title": "중요문서",
    "fileName": "document.pdf",
    "fileSize": 1048576,
    "contentType": "application/pdf",
    "uploadAt": "2024-01-15T10:30:00"
  }
}
```

#### 2. 파일 목록 조회
```http
GET /api/storage/files
```

#### 3. 파일 다운로드
```http
GET /api/storage/files/{id}/download
```

#### 4. 파일 미리보기 (브라우저)
```http
GET /api/storage/files/{id}/download?preview=true
```

#### 5. 파일 삭제
```http
DELETE /api/storage/files/{id}
```

---

## 🗄 데이터베이스 스키마

### Profile 테이블
```sql
CREATE TABLE profile (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  education VARCHAR(100),
  introduction TEXT,
  github VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(100),
  image_path VARCHAR(255),
  root_password VARCHAR(20)
);
```

### Project 테이블
```sql
CREATE TABLE project (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100),
  content TEXT,
  period VARCHAR(255),
  githublink VARCHAR(255)
);
```

### StoragedFile 테이블
```sql
CREATE TABLE storage_file (
  file_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100),
  file_name VARCHAR(100),
  file_path VARCHAR(500),
  file_size BIGINT,
  content_type VARCHAR(100),
  file_extension VARCHAR(10),
  upload_date TIMESTAMP
);
```

---

## 🐳 Docker 설정

### Dockerfile 구조
```dockerfile
# Stage 1: Build
FROM gradle:8.8.0-jdk17 AS build
WORKDIR /home/gradle/project
COPY . .
RUN ./gradlew build -x test --no-daemon

# Stage 2: Runtime
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=build /home/gradle/project/build/libs/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "-Dspring.profiles.active=docker", "app.jar"]
```

**최적화 포인트:**
- ✅ Multi-stage build로 이미지 크기 최소화
- ✅ JRE 사용으로 런타임 경량화
- ✅ Build cache 활용

### docker-compose.yml 주요 설정
```yaml
services:
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root1234
      MYSQL_DATABASE: mywebdb
      MYSQL_USER: pwb0101
      MYSQL_PASSWORD: 1234
    volumes:
      - db-data:/var/lib/mysql  # 영구 데이터 저장
    command:
      - --character-set-server=utf8mb4
      - --collation-server=utf8mb4_unicode_ci

  app:
    build: .
    depends_on:
      - db
    ports:
      - "8080:8080"
    volumes:
      - ./app/upload:/app/upload    # 업로드 파일 영구 저장
      - ./app/storage:/app/storage  # 스토리지 파일 영구 저장
```

---

## ⚙️ 주요 설정

### application.yml 핵심 설정
```yaml
# 파일 업로드 설정
spring:
  servlet:
    multipart:
      max-file-size: 100MB
      max-request-size: 100MB

# JPA 설정
  jpa:
    hibernate:
      ddl-auto: update        # 운영 환경에서는 validate 권장
    show-sql: true            # 개발 시 SQL 로깅
    properties:
      hibernate:
        format_sql: true
        dialect: org.hibernate.dialect.MySQL8Dialect

# MySQL UTF-8 설정
  datasource:
    url: jdbc:mysql://db:3306/mywebdb?characterEncoding=UTF-8&connectionCollation=utf8mb4_unicode_ci
```

---

## 🔒 보안 고려사항

1. **비밀번호 관리**: 현재 평문 저장 → 추후 BCrypt 암호화 권장
2. **인증/인가**: Spring Security 적용 고려
3. **파일 업로드 검증**: 
   - 파일 확장자 화이트리스트
   - 악성 파일 스캔
   - 업로드 경로 검증
4. **SQL Injection**: Spring Data JPA 사용으로 기본 방어
5. **CORS**: 현재 전체 허용 → 특정 도메인으로 제한 권장

---

## 🎯 향후 개선 계획

### Phase 1: 보안 강화
- [ ] Spring Security 통합
- [ ] JWT 기반 인증
- [ ] 비밀번호 암호화 (BCrypt)

### Phase 2: 기능 확장
- [ ] 블로그 포스팅 시스템
- [ ] 댓글 기능
- [ ] 방문자 통계
- [ ] 이미지 최적화 및 썸네일 생성

### Phase 3: 성능 최적화
- [ ] Redis 캐싱
- [ ] CDN 연동
- [ ] 이미지 Lazy Loading
- [ ] API Rate Limiting

### Phase 4: DevOps
- [ ] CI/CD 파이프라인 (GitHub Actions)
- [ ] Kubernetes 배포
- [ ] 모니터링 (Prometheus + Grafana)
- [ ] 로그 집계 (ELK Stack)

---

## 🧪 테스트

```bash
# 단위 테스트 실행
./gradlew test

# 통합 테스트 실행
./gradlew integrationTest

# 테스트 커버리지 확인
./gradlew jacocoTestReport
```

---

## 📄 라이선스

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 개발자

**박원빈 (Park Won-bin)**

- 📧 Email: pwb0101@example.com
- 💼 GitHub: [@pwb0101](https://github.com/pwb0101)
- 🔗 Portfolio: [https://yourportfolio.com](https://yourportfolio.com)

---

## 🙏 기여

프로젝트에 기여하고 싶으시다면:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 문의

프로젝트에 대한 질문이나 제안사항이 있으시면 Issue를 생성하거나 이메일로 연락주세요.

---

<div align="center">

**⭐ 이 프로젝트가 도움이 되셨다면 Star를 눌러주세요! ⭐**

Made with ❤️ by Park Won-bin

</div>
