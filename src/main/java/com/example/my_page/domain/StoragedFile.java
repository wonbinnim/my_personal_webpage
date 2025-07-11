package com.example.my_page.domain;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.sql.Timestamp;

@Entity
@Setter @Getter
@NoArgsConstructor
@Table(name = "storage_file")
public class StoragedFile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "file_id")
    private long id;

    @Column(length = 100)
    private String title;

    @Column(name = "file_name", length = 100)
    private String fileName;

    @Column(name = "file_path", length = 500)
    private String filePath;

    @Column(name = "file_size")
    private Long fileSize;

    @Column(name = "content_type", length = 100)
    private String contentType;

    @Column(name = "file_extension", length = 10)
    private String fileExtension;

    @Column(name = "upload_date")
    private Timestamp uploadAt;

}
