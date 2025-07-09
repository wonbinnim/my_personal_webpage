package com.example.my_page.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "project")
public class Project{
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(length = 100)
    private String title;
    
    @Column(columnDefinition = "TEXT")   
    private String content;
    
    @Column(length = 255)
    private String period;

    @Column(name = "githublink", length = 255)
    private String githubLink;

    public Project(String title, String content, String period, String githubLink) {
        this.title = title;
        this.content = content;
        this.period = period;
        this.githubLink = githubLink;
    }

    @Override
    public String toString() {
        return "Project{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", content='" + content + '\'' +
                ", period='" + period + '\'' +
                ", githubLink='" + githubLink + '\'' +
                '}';
    }
}