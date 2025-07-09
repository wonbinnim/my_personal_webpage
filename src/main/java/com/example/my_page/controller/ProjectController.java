package com.example.my_page.controller;


import com.example.my_page.domain.Project;
import com.example.my_page.dto.ProjectUpdateDto;
import com.example.my_page.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    @GetMapping
    public ResponseEntity<List<Project>> getAllProjects() {
        List<Project> projects = projectService.getProjects();
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Project> getProjectById(@PathVariable int id) {
        Project project = projectService.getProjectById(id);
        if (project != null) {
            return ResponseEntity.ok(project);
        } else {
            return ResponseEntity.notFound().build();
        }
    }


    @PostMapping("/save")
    public ResponseEntity<Map<String, Object>> saveProject(@Valid @ModelAttribute ProjectUpdateDto dto, BindingResult bindingResult){

        if (bindingResult.hasErrors()) {
            return ResponseEntity.badRequest().body(Map.of("success",false, "message","제목은 필수"));
        }

        Project savedProject = projectService.saveProject(dto);
        return ResponseEntity.ok(Map.of("success",true, "message", "프로젝트 추가 성공", "project", savedProject));

    }

    @PostMapping("/update")
    public ResponseEntity<Map<String, Object>> updateProject(@Valid @ModelAttribute ProjectUpdateDto dto,  BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            return ResponseEntity.badRequest().body(Map.of("success",false, "message","제목은 필수"));
        }

        Project updatedProject = projectService.updateProject(dto);
        return ResponseEntity.ok(Map.of("success",true, "message", "프로젝트 업데이트 성공", "project", updatedProject));
    }

    @PostMapping( "/delete/{id}")
    public ResponseEntity<Map<String, Object>> deleteProject(@PathVariable int id) {
        try{
            projectService.deleteProject(id);
            return ResponseEntity.ok(Map.of("success", true, "message", "프로젝트 삭제 성공"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", e.getMessage()));
        }

    }

}
