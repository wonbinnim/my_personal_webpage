package com.example.my_page.service;

import com.example.my_page.domain.Project;
import com.example.my_page.dto.ProjectUpdateDto;
import com.example.my_page.repository.ProjectRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    public List<Project> getProjects() {
        return projectRepository.findAll();
    }


    public Project updateProject(ProjectUpdateDto dto) {
        Project project = projectRepository.findById(dto.getId()).orElseThrow(()-> new EntityNotFoundException("프로젝트를 찾을 수 없습니다"));
        project.setTitle(dto.getTitle());
        project.setContent(dto.getContent());
        project.setPeriod(dto.getPeriod());
        project.setGithubLink(dto.getGithubLink());

        return projectRepository.save(project);

    }

    public Project saveProject(ProjectUpdateDto dto) {

        Project project = new Project();
        project.setTitle(dto.getTitle());
        project.setContent(dto.getContent());
        project.setPeriod(dto.getPeriod());
        project.setGithubLink(dto.getGithubLink());

        return projectRepository.save(project);
    }

    public Project getProjectById(int id) {
        Optional<Project> project = projectRepository.findById(id);
        if(project.isPresent()) {
            return project.get();
        }
        else{
            throw new RuntimeException("프로필 준비 중");
        }
    }

    public void deleteProject(int id) {
        projectRepository.deleteById(id);
    }

}
