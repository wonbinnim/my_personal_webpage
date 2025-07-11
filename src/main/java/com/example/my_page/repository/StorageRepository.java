package com.example.my_page.repository;

import com.example.my_page.domain.StoragedFile;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface StorageRepository extends JpaRepository<StoragedFile,Long> {
    List<StoragedFile> findAllByOrderByUploadAtDesc();
    List<StoragedFile> findByTitleContainingOrFileNameContaining(String title, String fileName);
}
