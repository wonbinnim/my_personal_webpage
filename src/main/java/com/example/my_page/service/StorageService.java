package com.example.my_page.service;


import com.example.my_page.domain.StoragedFile;
import com.example.my_page.repository.StorageRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.sql.Timestamp;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@Transactional
public class StorageService {

    @Autowired
    private StorageRepository storageRepository;

    @Value("${app.storage.path}")
    private String uploadPath;


    public StoragedFile saveFile(MultipartFile file, String title) throws IOException {
        validateFile(file);

        String storedFileName = generateUniqueFileName(file.getOriginalFilename());

        String datePath = createDatePath();
        String fullPath = uploadPath + File.separator + datePath;
        String filePath = fullPath + File.separator + storedFileName;

        File directory = new File(fullPath);
        if (!directory.exists()) {
            directory.mkdirs();
        }

        file.transferTo(new File(filePath));

        StoragedFile saveFile = new StoragedFile();
        saveFile.setTitle(title);
        saveFile.setFileName(file.getOriginalFilename());
        saveFile.setFilePath(filePath);
        saveFile.setFileSize(file.getSize());
        saveFile.setContentType(file.getContentType());
        saveFile.setFileExtension(getFileExtension(file.getOriginalFilename()));
        saveFile.setUploadAt(new Timestamp(System.currentTimeMillis()));

        return storageRepository.save(saveFile);

    }

    public List<StoragedFile> getAllFiles() {
        return storageRepository.findAllByOrderByUploadAtDesc();
    }

    public StoragedFile getFileById(Long id) {
        return storageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("파일을 찾을 수 없습니다"));
    }

    public void deleteFile(Long id) throws IOException {
        StoragedFile fileEntity = getFileById(id);

        // 물리적 파일 삭제
        File physicalFile = new File(fileEntity.getFilePath());
        if (physicalFile.exists()) {
            physicalFile.delete();
        }

        // DB에서 삭제
        storageRepository.delete(fileEntity);
    }

    public Map<String, Object> getStorageStats() {
        Map<String, Object> stats = new HashMap<>();

        List<StoragedFile> allFiles = storageRepository.findAll();
        Long totalSize = allFiles.stream()
                .mapToLong(StoragedFile::getFileSize)
                .sum();

        stats.put("totalFiles", allFiles.size());
        stats.put("totalSize", formatFileSize(totalSize));
        stats.put("totalDownloads", 0); // 다운로드 카운트 기능 추가시

        return stats;
    }

    private void validateFile(MultipartFile file) {
        if (file.isEmpty()) {
            throw new RuntimeException("파일이 비어있습니다");
        }

        if (file.getSize() > 100 * 1024 * 1024) { // 100MB
            throw new RuntimeException("파일 크기는 100MB를 초과할 수 없습니다");
        }
    }

    private String generateUniqueFileName(String originalFilename) {
        String extension = getFileExtension(originalFilename);
        return UUID.randomUUID().toString() + extension;
    }

    private String getFileExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return "";
        }
        return filename.substring(filename.lastIndexOf("."));
    }

    private String createDatePath() {
        LocalDate now = LocalDate.now();
        return now.getYear() + File.separator +
                String.format("%02d", now.getMonthValue()) + File.separator +
                String.format("%02d", now.getDayOfMonth());
    }

    private String formatFileSize(Long bytes) {
        if (bytes == 0) return "0 Bytes";
        String[] sizes = {"Bytes", "KB", "MB", "GB"};
        int i = (int) Math.floor(Math.log(bytes) / Math.log(1024));
        return Math.round(bytes / Math.pow(1024, i) * 100.0) / 100.0 + " " + sizes[i];
    }
}
