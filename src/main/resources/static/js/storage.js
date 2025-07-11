// Storage 페이지 전용 JavaScript - 백엔드 API 연동
let selectedFile = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeStoragePage();
});

function initializeStoragePage() {
    const fileInput = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');

    if (!fileInput || !uploadArea) return;

    setupDragAndDrop(uploadArea, fileInput);
    fileInput.addEventListener('change', handleFileSelect);
    setupViewControls();
    setupSearchFunction();
    setupFileSelection();
    setupModal();
    loadFiles();
    loadStorageStats();

    // 대량 작업 버튼들 초기 상태 설정
    initializeBulkButtons();
}

function initializeBulkButtons() {
    const downloadSelectedBtn = document.getElementById('downloadSelectedBtn');
    const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');

    if (downloadSelectedBtn) {
        downloadSelectedBtn.style.display = 'none';
        downloadSelectedBtn.disabled = true;
    }

    if (deleteSelectedBtn) {
        deleteSelectedBtn.style.display = 'none';
        deleteSelectedBtn.disabled = true;
    }
}

function setupDragAndDrop(uploadArea, fileInput) {
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });

    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
    });

    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            showUploadForm(files[0]);
        }
    });

    uploadArea.addEventListener('click', function() {
        fileInput.click();
    });
}

function handleFileSelect(e) {
    const files = e.target.files;
    if (files.length > 0) {
        showUploadForm(files[0]);
    }
}

function showUploadForm(file) {
    selectedFile = file;
    document.getElementById('uploadArea').style.display = 'none';
    document.getElementById('uploadForm').style.display = 'block';
    document.getElementById('selectedFileName').value = file.name;
    document.getElementById('fileTitle').focus();
}

function cancelUpload() {
    selectedFile = null;
    document.getElementById('uploadForm').style.display = 'none';
    document.getElementById('uploadArea').style.display = 'block';
    document.getElementById('fileTitle').value = '';
    document.getElementById('selectedFileName').value = '';
    document.getElementById('fileInput').value = '';
}

function confirmUpload() {
    const title = document.getElementById('fileTitle').value.trim();
    if (!title) {
        alert('제목을 입력해주세요.');
        return;
    }

    if (!selectedFile) {
        alert('파일을 선택해주세요.');
        return;
    }

    uploadFileToServer(selectedFile, title);
}

function uploadFileToServer(file, title) {
    const uploadProgress = document.getElementById('uploadProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');

    uploadProgress.style.display = 'block';

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);

    // 실제 백엔드 API 호출
    fetch('/api/storage/upload', {
        method: 'POST',
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            uploadProgress.style.display = 'none';
            progressFill.style.width = '0%';
            progressText.textContent = '0%';

            if (data.success) {
                cancelUpload();
                loadFiles();
                loadStorageStats();
                showToast('파일 업로드가 완료되었습니다!', 'success');
            } else {
                showToast('파일 업로드에 실패했습니다: ' + data.message, 'error');
            }
        })
        .catch(error => {
            uploadProgress.style.display = 'none';
            progressFill.style.width = '0%';
            progressText.textContent = '0%';
            console.error('업로드 실패:', error);
            showToast('파일 업로드에 실패했습니다.', 'error');
        });

    // 진행률 애니메이션 (실제 진행률이 아닌 UI 효과)
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 90) {
            clearInterval(interval);
            progress = 90;
        }
        progressFill.style.width = progress + '%';
        progressText.textContent = Math.round(progress) + '%';
    }, 200);
}

function setupViewControls() {
    const gridViewBtn = document.getElementById('gridView');
    const listViewBtn = document.getElementById('listView');
    const fileContainer = document.getElementById('fileContainer');

    if (!gridViewBtn || !listViewBtn || !fileContainer) return;

    gridViewBtn.addEventListener('click', () => {
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
        fileContainer.className = 'file-container grid-view';

        const fileItems = fileContainer.querySelectorAll('.file-item');
        fileItems.forEach(item => {
            item.classList.remove('list-item');
            item.classList.add('grid-item');
        });
    });

    listViewBtn.addEventListener('click', () => {
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
        fileContainer.className = 'file-container list-view';

        const fileItems = fileContainer.querySelectorAll('.file-item');
        fileItems.forEach(item => {
            item.classList.remove('grid-item');
            item.classList.add('list-item');
        });
    });
}

function setupSearchFunction() {
    const searchInput = document.getElementById('searchFiles');
    if (!searchInput) return;

    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const fileItems = document.querySelectorAll('.file-item');

        fileItems.forEach(item => {
            const fileTitle = item.querySelector('.file-title').textContent.toLowerCase();
            const fileName = item.querySelector('.file-name').textContent.toLowerCase();
            if (fileTitle.includes(searchTerm) || fileName.includes(searchTerm)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });

        updateEmptyState(searchTerm);
    });
}

function updateEmptyState(searchTerm = '') {
    const fileItems = document.querySelectorAll('.file-item');
    const visibleItems = Array.from(fileItems).filter(item => item.style.display !== 'none');
    const emptyState = document.getElementById('emptyState');

    if (visibleItems.length === 0 && searchTerm !== '') {
        emptyState.style.display = 'block';
        emptyState.innerHTML = `
            <i class="fas fa-search empty-icon"></i>
            <h3>검색 결과가 없습니다</h3>
            <p>"${searchTerm}"에 대한 결과를 찾을 수 없습니다</p>
        `;
    } else if (visibleItems.length === 0 && fileItems.length === 0) {
        emptyState.style.display = 'block';
        emptyState.innerHTML = `
            <i class="fas fa-folder-open empty-icon"></i>
            <h3>저장된 파일이 없습니다</h3>
            <p>위의 업로드 영역을 통해 파일을 업로드해보세요</p>
        `;
    } else {
        emptyState.style.display = 'none';
    }
}

function setupFileSelection() {
    const selectAllBtn = document.getElementById('selectAllBtn');
    const downloadSelectedBtn = document.getElementById('downloadSelectedBtn');
    const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');

    if (!selectAllBtn || !downloadSelectedBtn || !deleteSelectedBtn) return;

    selectAllBtn.addEventListener('click', function() {
        const checkboxes = document.querySelectorAll('.file-checkbox');
        const allChecked = Array.from(checkboxes).every(cb => cb.checked);

        checkboxes.forEach(checkbox => {
            checkbox.checked = !allChecked;
            const fileItem = checkbox.closest('.file-item');
            if (checkbox.checked) {
                fileItem.classList.add('selected');
            } else {
                fileItem.classList.remove('selected');
            }
        });

        updateBulkButtons();
        selectAllBtn.innerHTML = allChecked ?
            '<i class="fas fa-check-square"></i> 전체 선택' :
            '<i class="fas fa-square"></i> 전체 해제';
    });

    downloadSelectedBtn.addEventListener('click', function() {
        const selectedFiles = document.querySelectorAll('.file-checkbox:checked');
        if (selectedFiles.length === 0) return;

        if (confirm(`선택된 ${selectedFiles.length}개의 파일을 다운로드하시겠습니까?`)) {
            const fileIds = Array.from(selectedFiles).map(checkbox => {
                return checkbox.closest('.file-item').dataset.fileId;
            });

            // 각 파일을 순차적으로 다운로드
            fileIds.forEach((id, index) => {
                setTimeout(() => {
                    downloadFile(id, true); // 강제 다운로드 모드
                }, index * 500); // 0.5초 간격으로 다운로드
            });

            showToast(`${selectedFiles.length}개 파일 다운로드를 시작합니다.`, 'info');
        }
    });

    deleteSelectedBtn.addEventListener('click', function() {
        const selectedFiles = document.querySelectorAll('.file-checkbox:checked');
        if (selectedFiles.length === 0) return;

        if (confirm(`선택된 ${selectedFiles.length}개의 파일을 삭제하시겠습니까?`)) {
            const fileIds = Array.from(selectedFiles).map(checkbox => {
                return checkbox.closest('.file-item').dataset.fileId;
            });

            // 백엔드 API로 삭제 요청
            Promise.all(fileIds.map(id =>
                fetch(`/api/storage/files/${id}`, { method: 'DELETE' })
                    .then(response => response.json())
            ))
                .then(responses => {
                    const allSuccess = responses.every(response => response.success);

                    if (allSuccess) {
                        selectedFiles.forEach(checkbox => {
                            const fileItem = checkbox.closest('.file-item');
                            fileItem.remove();
                        });

                        updateBulkButtons();
                        loadStorageStats();
                        showToast('선택된 파일들이 삭제되었습니다.', 'success');
                        updateEmptyState();
                    } else {
                        showToast('일부 파일 삭제에 실패했습니다.', 'error');
                        loadFiles(); // 새로고침
                    }
                })
                .catch(error => {
                    console.error('삭제 실패:', error);
                    showToast('파일 삭제에 실패했습니다.', 'error');
                });
        }
    });
}

function updateBulkButtons() {
    const checkboxes = document.querySelectorAll('.file-checkbox');
    const checkedBoxes = document.querySelectorAll('.file-checkbox:checked');
    const selectAllBtn = document.getElementById('selectAllBtn');
    const downloadSelectedBtn = document.getElementById('downloadSelectedBtn');
    const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');

    if (!selectAllBtn || !downloadSelectedBtn || !deleteSelectedBtn) return;

    const hasSelected = checkedBoxes.length > 0;
    const allSelected = checkboxes.length > 0 && checkboxes.length === checkedBoxes.length;

    // 다운로드 버튼 관리
    if (hasSelected) {
        downloadSelectedBtn.disabled = false;
        downloadSelectedBtn.innerHTML = `<i class="fas fa-download"></i> 다운로드 (${checkedBoxes.length})`;
        downloadSelectedBtn.style.display = 'inline-block';
    } else {
        downloadSelectedBtn.disabled = true;
        downloadSelectedBtn.innerHTML = '<i class="fas fa-download"></i> 다운로드';
        downloadSelectedBtn.style.display = 'none';
    }

    // 삭제 버튼 관리
    if (hasSelected) {
        deleteSelectedBtn.disabled = false;
        deleteSelectedBtn.innerHTML = `<i class="fas fa-trash"></i> 삭제 (${checkedBoxes.length})`;
        deleteSelectedBtn.style.display = 'inline-block';
    } else {
        deleteSelectedBtn.disabled = true;
        deleteSelectedBtn.innerHTML = '<i class="fas fa-trash"></i> 삭제';
        deleteSelectedBtn.style.display = 'none';
    }

    selectAllBtn.innerHTML = allSelected ?
        '<i class="fas fa-square"></i> 전체 해제' :
        '<i class="fas fa-check-square"></i> 전체 선택';
}

function setupModal() {
    const modal = document.getElementById('previewModal');
    const closeModal = document.getElementById('closeModal');

    if (!modal || !closeModal) return;

    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function loadFiles() {
    fetch('/api/storage/files')
        .then(response => response.json())
        .then(files => {
            const fileContainer = document.getElementById('fileContainer');
            const emptyState = document.getElementById('emptyState');

            if (!fileContainer || !emptyState) return;

            if (files.length === 0) {
                fileContainer.innerHTML = '';
                updateEmptyState();
                return;
            }

            emptyState.style.display = 'none';
            fileContainer.innerHTML = files.map(file => createFileItem(file)).join('');
            setupFileItemEvents();
        })
        .catch(error => {
            console.error('파일 목록 로드 실패:', error);
            showToast('파일 목록을 불러오는데 실패했습니다.', 'error');
        });
}

function loadStorageStats() {
    fetch('/api/storage/stats')
        .then(response => response.json())
        .then(stats => {
            document.getElementById('totalFiles').textContent = stats.totalFiles || 0;
            document.getElementById('totalSize').textContent = stats.totalSize || '0 MB';
            document.getElementById('totalDownloads').textContent = stats.totalDownloads || 0;
        })
        .catch(error => {
            console.error('통계 로드 실패:', error);
            // 기본값 유지
        });
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR') + ' ' + date.toLocaleTimeString('ko-KR', {hour: '2-digit', minute: '2-digit'});
}

function createFileItem(file) {
    const icon = getFileIcon(file.contentType);
    const isGridView = document.getElementById('fileContainer').classList.contains('grid-view');
    const itemClass = isGridView ? 'grid-item' : 'list-item';

    // PDF 파일인지 확인
    const isPdf = file.contentType === 'application/pdf' || file.fileName.toLowerCase().endsWith('.pdf');

    return `
        <div class="file-item ${itemClass}" data-file-id="${file.id}">
            <input type="checkbox" class="file-checkbox" onchange="handleFileCheckboxChange(this)">
            <i class="fas ${icon} file-icon"></i>
            <div class="file-info">
                <div class="file-title">${escapeHtml(file.title)}</div>
                <div class="file-name">${escapeHtml(file.fileName)}</div>
                <div class="file-details">
                    <span>${formatFileSize(file.fileSize)}</span>
                    <span>${formatDate(file.uploadAt)}</span>
                </div>
            </div>
            <div class="file-actions">
                ${isPdf ? `
                    <button class="file-action-btn preview-btn" onclick="previewPdf(${file.id})" title="미리보기">
                        <i class="fas fa-eye"></i> 미리보기
                    </button>
                ` : ''}
                <button class="file-action-btn download-btn" onclick="downloadFile(${file.id}, true)" title="다운로드">
                    <i class="fas fa-download"></i> 다운로드
                </button>
                <button class="file-action-btn delete-btn" onclick="deleteFile(${file.id})" title="삭제">
                    <i class="fas fa-trash"></i> 삭제
                </button>
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getFileIcon(contentType) {
    if (!contentType) return 'fa-file';

    if (contentType.startsWith('image/')) return 'fa-file-image';
    if (contentType.startsWith('video/')) return 'fa-file-video';
    if (contentType.startsWith('audio/')) return 'fa-file-audio';
    if (contentType === 'application/pdf') return 'fa-file-pdf';
    if (contentType.includes('word')) return 'fa-file-word';
    if (contentType.includes('excel') || contentType.includes('spreadsheet')) return 'fa-file-excel';
    if (contentType.includes('powerpoint') || contentType.includes('presentation')) return 'fa-file-powerpoint';
    if (contentType.includes('zip') || contentType.includes('rar') || contentType.includes('archive')) return 'fa-file-archive';
    if (contentType.startsWith('text/')) return 'fa-file-alt';

    return 'fa-file';
}

function setupFileItemEvents() {
    const fileItems = document.querySelectorAll('.file-item');

    fileItems.forEach(item => {
        const checkbox = item.querySelector('.file-checkbox');
        if (checkbox) {
            // 기존 이벤트 리스너 제거 후 새로 추가
            checkbox.removeEventListener('change', handleFileCheckboxChange);
            checkbox.addEventListener('change', function() {
                handleFileCheckboxChange(this);
            });
        }

        item.addEventListener('click', function(e) {
            if (e.target.type === 'checkbox' || e.target.closest('.file-actions')) {
                return;
            }

            const fileId = item.dataset.fileId;
            openFilePreview(fileId);
        });
    });

    // 체크박스 상태 초기화
    updateBulkButtons();
}

function handleFileCheckboxChange(checkbox) {
    const fileItem = checkbox.closest('.file-item');

    if (checkbox.checked) {
        fileItem.classList.add('selected');
    } else {
        fileItem.classList.remove('selected');
    }

    updateBulkButtons();
}

function openFilePreview(fileId) {
    const modal = document.getElementById('previewModal');
    const modalFileName = document.getElementById('modalFileName');
    const modalBody = document.getElementById('modalBody');

    if (!modal || !modalFileName || !modalBody) return;

    modalFileName.textContent = '파일 미리보기';
    modalBody.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <i class="fas fa-file" style="font-size: 4rem; color: #ccc; margin-bottom: 20px;"></i>
            <p>파일 미리보기 기능은 개발 중입니다.</p>
            <p>파일 ID: ${fileId}</p>
            <button class="btn btn-primary" onclick="downloadFile(${fileId})" style="margin-top: 20px;">
                <i class="fas fa-download"></i> 다운로드
            </button>
        </div>
    `;

    modal.style.display = 'block';
}

function downloadFile(fileId, forceDownload = false) {
    const fileItem = document.querySelector(`[data-file-id="${fileId}"]`);

    // PDF 파일이고 강제 다운로드가 아닌 경우에만 미리보기 안내
    if (fileItem && !forceDownload) {
        const filename = fileItem.querySelector('.file-name')?.textContent ||
            fileItem.querySelector('.file-title')?.textContent || 'file';
        const fileExtension = filename.split('.').pop()?.toLowerCase();

        if (fileExtension === 'pdf') {
            showToast('PDF 파일은 미리보기 버튼을 사용해주세요.', 'info');
            return;
        }
    }

    // 백엔드에서 이미 원본 파일명으로 Content-Disposition 헤더를 설정하므로
    // 단순히 다운로드 URL로 이동하면 됩니다
    const downloadUrl = `/api/storage/files/${fileId}/download`;

    // 새 탭에서 열지 않고 직접 다운로드
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.style.display = 'none';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('파일 다운로드를 시작합니다.', 'success');

    // 통계 업데이트를 위해 약간의 지연 후 새로고침
    setTimeout(() => {
        loadStorageStats();
    }, 1000);
}

function deleteFile(fileId) {
    if (confirm('정말로 이 파일을 삭제하시겠습니까?')) {
        fetch(`/api/storage/files/${fileId}`, {
            method: 'DELETE'
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    const fileItem = document.querySelector(`[data-file-id="${fileId}"]`);
                    if (fileItem) {
                        fileItem.remove();
                    }

                    loadStorageStats();
                    showToast('파일이 삭제되었습니다.', 'success');
                    updateEmptyState();
                } else {
                    throw new Error(data.message || '삭제 실패');
                }
            })
            .catch(error => {
                console.error('삭제 실패:', error);
                showToast('파일 삭제에 실패했습니다.', 'error');
            });
    }
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// PDF 미리보기 함수
function previewPdf(fileId) {
    const previewUrl = `/api/storage/files/${fileId}/download?preview=true`;
    const newWindow = window.open(previewUrl, '_blank');
    if (newWindow) {
        showToast('PDF 미리보기를 시작합니다.', 'info');
    } else {
        showToast('팝업이 차단되었습니다. 팝업을 허용해주세요.', 'error');
    }
}