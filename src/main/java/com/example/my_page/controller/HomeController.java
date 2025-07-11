package com.example.my_page.controller;

import com.example.my_page.domain.Profile;
import com.example.my_page.domain.Project;
import com.example.my_page.service.ProfileService;
import com.example.my_page.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@Controller
public class HomeController {

    @Autowired
    private ProfileService profileService;

    @Autowired
    private ProjectService projectService;


    @GetMapping("/")
    public String home(Model model) {
        try {
            Profile profile = profileService.getProfile();
            List<Project> projects = projectService.getProjects();

            model.addAttribute("profile", profile);
            model.addAttribute("projects", projects != null ? projects : List.of());

            return "portfolio";
        } catch (Exception e) {
            // 로그 출력
            e.printStackTrace();
            
            // 기본값으로 처리
            model.addAttribute("profile", null);
            model.addAttribute("projects", List.of());
            
            return "portfolio";
        }
    }


    @GetMapping("/about")
    public String about() {
        return "portfolio_about";
    }

    @GetMapping("/storage")
    public String storage(Model model) {
        try {
            // navItems는 글로벌 컨트롤러 어드바이스에서 제공되거나
            // 여기서 직접 추가해야 합니다
            return "storage";
        } catch (Exception e) {
            e.printStackTrace();
            return "storage";
        }
    }

}