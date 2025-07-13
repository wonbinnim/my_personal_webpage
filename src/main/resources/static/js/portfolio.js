// 전역 변수
let currentProfile = null;
let currentProjectId = null;
// isAuthenticated 변수 제거 - 매번 인증받도록
let authAction = null; // 인증 후 실행할 액션

// 네비게이션 관련 함수
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // 현재 페이지에 맞는 네비게이션 활성화
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
    
    // 모바일에서 메뉴 클릭 시 메뉴 닫기
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
}

// About 페이지로 이동하는 함수
function goToAbout() {
    window.location.href = '/about';
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 네비게이션 초기화
    initNavigation();

    // Storage 비밀번호 오류 토스트 메시지 처리
    const storageErrorDiv = document.getElementById('storageError');
    if (storageErrorDiv) {
        const errorMessage = storageErrorDiv.getAttribute('data-error');
        if (errorMessage) {
            showToast(errorMessage, 'error');
        }
    }

    // Contact 폼 초기화 (contact 페이지에만 있는 경우)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // 기존 포트폴리오 관련 코드는 해당 페이지에서만 실행
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        // 프로필 정보를 DOM에서 읽어와서 저장
        loadProfileFromDOM();

        // 폼 이벤트 리스너 등록
        profileForm.addEventListener('submit', saveProfile);
        document.getElementById('projectForm').addEventListener('submit', saveProject);
        document.getElementById('passwordForm').addEventListener('submit', authenticatePassword);

        // 모달 외부 클릭 시 닫기
        window.addEventListener('click', function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
            }
        });
    }
});

// DOM에서 프로필 정보 읽어오기
function loadProfileFromDOM() {
    const nameElement = document.querySelector('.profile-info .name');
    const titleElement = document.querySelector('.profile-info .title');
    const descriptionElement = document.querySelector('.profile-info .description');
    
    currentProfile = {
        name: nameElement ? nameElement.textContent.trim() : '',
        education: titleElement ? titleElement.textContent.trim() : '',
        introduction: descriptionElement ? descriptionElement.textContent.trim() : '',
        email: '',
        phone: '',
        github: ''
    };
    
    // 연락처 정보도 읽어오기
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        const icon = item.querySelector('i');
        if (icon) {
            if (icon.classList.contains('fa-envelope')) {
                const span = item.querySelector('span');
                if (span) currentProfile.email = span.textContent.trim();
            } else if (icon.classList.contains('fa-phone')) {
                const span = item.querySelector('span');
                if (span) currentProfile.phone = span.textContent.trim();
            } else if (icon.classList.contains('fa-github')) {
                const link = item.querySelector('a');
                if (link) currentProfile.github = link.href;
            }
        }
    });
}

// 프로필 수정 모달 열기
function editProfile() {
    // 매번 인증 요구
    authAction = 'editProfile';
    showPasswordModal();
}

// 프로필 저장
function saveProfile(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    
    fetch('/api/profile/update', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            closeModal('profileModal');
            showToast('프로필이 성공적으로 저장되었습니다.', 'success');
            // AJAX로 프로필 정보 업데이트 (페이지 새로고침 없이)
            updateProfileDisplay(data.profile);
            // 전역 변수도 업데이트
            loadProfileFromDOM();
        } else {
            showToast(data.message || '프로필 저장에 실패했습니다.', 'error');
        }
    })
    .catch(error => {
        console.error('프로필 저장 실패:', error);
        showToast('프로필 저장 중 오류가 발생했습니다.', 'error');
    });
}

// 프로필 정보 화면 업데이트 (페이지 새로고침 없이)
function updateProfileDisplay(profile) {
    // 이름 업데이트
    const nameElement = document.querySelector('.profile-info .name');
    if (nameElement) {
        nameElement.textContent = profile.name || '이름을 설정하세요';
    }
    
    // 학력 업데이트
    const titleElement = document.querySelector('.profile-info .title');
    if (titleElement) {
        titleElement.textContent = profile.education || '학력을 설정하세요';
    }
    
    // 소개 업데이트
    const descriptionElement = document.querySelector('.profile-info .description');
    if (descriptionElement) {
        descriptionElement.textContent = profile.introduction || '간략한 소개를 설정하세요';
    }
    
    // 연락처 정보 업데이트
    const contactInfo = document.querySelector('.contact-info');
    if (contactInfo) {
        contactInfo.innerHTML = '';
        
        if (profile.email) {
            contactInfo.innerHTML += `
                <div class="contact-item">
                    <i class="fas fa-envelope"></i>
                    <span>${profile.email}</span>
                </div>
            `;
        }
        
        if (profile.phone) {
            contactInfo.innerHTML += `
                <div class="contact-item">
                    <i class="fas fa-phone"></i>
                    <span>${profile.phone}</span>
                </div>
            `;
        }
        
        if (profile.github) {
            contactInfo.innerHTML += `
                <div class="contact-item">
                    <i class="fab fa-github"></i>
                    <a href="${profile.github}" target="_blank">${profile.github}</a>
                </div>
            `;
        }
    }
}

// 프로젝트 목록 로드
function loadProjects() {
    fetch('/api/projects')
        .then(response => response.json())
        .then(projects => {
            updateProjectsDisplay(projects);
        })
        .catch(error => console.error('프로젝트 로드 실패:', error));
}

// 프로젝트 표시 업데이트
function updateProjectsDisplay(projects) {
    const projectsGrid = document.getElementById('projectsGrid');
    
    projectsGrid.innerHTML = projects.map(project => `
        <div class="project-card">
            <button class="edit-btn" onclick="editProject(${project.id})">
                <i class="fas fa-cog"></i>
            </button>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p class="project-description">${project.content}</p>
                ${project.period ? `
                    <div class="project-period">
                        <span class="period-tag">${project.period}</span>
                    </div>
                ` : ''}
                <div class="project-links">
                    ${project.githubLink ? `
                        <a href="${project.githubLink}" target="_blank" class="github-link">
                            <i class="fab fa-github"></i>
                            GitHub
                        </a>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// 프로젝트 추가 모달 열기
function addProject() {
    // 매번 인증 요구
    authAction = 'addProject';
    showPasswordModal();
}

// 프로젝트 수정 모달 열기
function editProject(projectId) {
    // 매번 인증 요구
    authAction = { type: 'editProject', projectId: projectId };
    showPasswordModal();
}

// 프로젝트 저장
function saveProject(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const apiUrl = currentProjectId ? '/api/projects/update' : '/api/projects/save';
    
    // 수정일 때는 ID 추가
    if (currentProjectId) {
        formData.append('id', currentProjectId);
    }
    
    fetch(apiUrl, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            closeModal('projectModal');
            showToast(data.message || '프로젝트가 성공적으로 저장되었습니다.', 'success');
            // 프로젝트 목록 새로고침
            loadProjects();
        } else {
            showToast(data.message || '프로젝트 저장에 실패했습니다.', 'error');
        }
    })
    .catch(error => {
        console.error('프로젝트 저장 실패:', error);
        showToast('프로젝트 저장 중 오류가 발생했습니다.', 'error');
    });
}

// 프로젝트 삭제
function deleteProject() {
    if (!currentProjectId) return;
    
    // 커스텀 삭제 확인 모달 표시
    document.getElementById('confirmDeleteModal').style.display = 'block';
}

// 삭제 확인 후 실제 삭제 실행
function confirmDeleteProject() {
    const deleteButton = document.getElementById('confirmDeleteBtn');
    deleteButton.disabled = true;
    deleteButton.textContent = '삭제 중...';
    
    fetch(`/api/projects/delete/${currentProjectId}`, {
        method: 'POST'
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return response.json().then(error => Promise.reject(error));
        }
    })
    .then(data => {
        if (data.success) {
            closeModal('confirmDeleteModal');
            closeModal('projectModal');
            showToast(data.message || '프로젝트가 성공적으로 삭제되었습니다.', 'success');
            loadProjects();
        } else {
            closeModal('confirmDeleteModal');
            showToast(data.message || '프로젝트 삭제에 실패했습니다.', 'error');
        }
    })
    .catch(error => {
        console.error('프로젝트 삭제 실패:', error);
        closeModal('confirmDeleteModal');
        showToast('프로젝트 삭제 중 오류가 발생했습니다.', 'error');
    })
    .finally(() => {
        deleteButton.disabled = false;
        deleteButton.textContent = '삭제';
    });
}

// 모달 닫기
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    
    // 에러 메시지 초기화
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.style.display = 'none';
        element.textContent = '';
    });
}

// 토스트 메시지 표시
function showToast(message, type = 'info') {
    // 기존 토스트 제거
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // 새 토스트 생성
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // 애니메이션으로 표시
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // 3초 후 자동 제거
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// 비밀번호 인증 모달 표시
function showPasswordModal() {
    document.getElementById('passwordModal').style.display = 'block';
    document.getElementById('adminPassword').value = '';
    document.getElementById('passwordError').style.display = 'none';
    document.getElementById('adminPassword').focus();
}

// 비밀번호 인증 처리
function authenticatePassword(event) {
    event.preventDefault();
    
    const password = document.getElementById('adminPassword').value;
    const submitButton = event.target.querySelector('button[type="submit"]');
    
    submitButton.disabled = true;
    submitButton.textContent = '확인 중...';
    
    fetch('/api/profile/auth', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `password=${encodeURIComponent(password)}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            closeModal('passwordModal');
            showToast('인증되었습니다.', 'success');
            
            // 인증 후 바로 액션 실행 (인증 상태 저장하지 않음)
            executeAuthAction();
        } else {
            document.getElementById('passwordError').style.display = 'block';
            document.getElementById('passwordError').textContent = '비밀번호가 올바르지 않습니다.';
            document.getElementById('adminPassword').value = '';
            document.getElementById('adminPassword').focus();
        }
    })
    .catch(error => {
        console.error('인증 실패:', error);
        showToast('인증 중 오류가 발생했습니다.', 'error');
    })
    .finally(() => {
        submitButton.disabled = false;
        submitButton.textContent = '확인';
    });
}

// 인증 후 액션 실행
function executeAuthAction() {
    if (!authAction) return;
    
    if (authAction === 'editProfile') {
        // 프로필 수정 모달 열기
        const modal = document.getElementById('profileModal');
        
        // 현재 프로필 정보를 폼에 채우기
        if (currentProfile) {
            document.getElementById('profileName').value = currentProfile.name !== '이름을 설정하세요' ? currentProfile.name : '';
            document.getElementById('profileEducation').value = currentProfile.education !== '학력을 설정하세요' ? currentProfile.education : '';
            document.getElementById('profileIntroduction').value = currentProfile.introduction !== '간략한 소개를 설정하세요' ? currentProfile.introduction : '';
            document.getElementById('profileEmail').value = currentProfile.email || '';
            document.getElementById('profilePhone').value = currentProfile.phone || '';
            document.getElementById('profileGithub').value = currentProfile.github || '';
        }
        
        modal.style.display = 'block';
        
    } else if (authAction === 'addProject') {
        // 프로젝트 추가 모달 열기
        currentProjectId = null;
        document.getElementById('projectModalTitle').textContent = '프로젝트 추가';
        document.getElementById('deleteProjectBtn').style.display = 'none';
        document.getElementById('projectForm').reset();
        document.getElementById('projectModal').style.display = 'block';
        
    } else if (authAction && authAction.type === 'editProject') {
        // 프로젝트 수정 모달 열기
        const projectId = authAction.projectId;
        currentProjectId = projectId;
        document.getElementById('projectModalTitle').textContent = '프로젝트 수정';
        document.getElementById('deleteProjectBtn').style.display = 'block';
        
        fetch(`/api/projects/${projectId}`)
            .then(response => response.json())
            .then(project => {
                document.getElementById('projectId').value = project.id;
                document.getElementById('projectTitle').value = project.title;
                document.getElementById('projectContent').value = project.content;
                document.getElementById('projectPeriod').value = project.period || '';
                document.getElementById('projectGithubLink').value = project.githubLink || '';
                
                document.getElementById('projectModal').style.display = 'block';
            })
            .catch(error => {
                console.error('프로젝트 로드 실패:', error);
                showToast('프로젝트 정보를 불러오는데 실패했습니다.', 'error');
            });
    }
    
    authAction = null;
}

// Contact 폼 처리 함수
function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // 폼 데이터 수집
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // 여기서 실제로는 서버로 데이터를 전송하거나 이메일 서비스를 연동할 수 있습니다
    console.log('Contact form data:', contactData);
    
    // 임시로 성공 메시지 표시
    alert('메시지가 성공적으로 전송되었습니다!');
    form.reset();
}

// 페이지 로드 완료 후 프로젝트 목록 로드
window.addEventListener('load', function() {
    loadProjects();
});
