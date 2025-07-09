package com.example.my_page.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "profile")
public class Profile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(length = 100)
    private String education;

    @Column(columnDefinition = "TEXT")
    private String introduction;

    @Column(length = 255)
    private String github;

    @Column(length = 255)
    private String email;

    @Column(length = 100)
    private String phone;

    @Column(name = "image_path", length = 255)
    private String imagePath;

    @Column(name = "root_password", length = 20)
    private String password;

    public Profile(String name, String education, String introduction,
                   String github, String email, String phone, String imagePath) {
        this.name = name;
        this.education = education;
        this.introduction = introduction;
        this.github = github;
        this.email = email;
        this.phone = phone;
        this.imagePath = imagePath;
    }

    @Override
    public String toString() {
        return "Profile{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", education='" + education + '\'' +
                ", introduction='" + introduction + '\'' +
                ", github='" + github + '\'' +
                ", email='" + email + '\'' +
                ", phone='" + phone + '\'' +
                ", imagePath='" + imagePath + '\'' +
                '}';
    }
}