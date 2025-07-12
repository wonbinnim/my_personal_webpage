package com.example.my_page.controller;

import com.example.my_page.domain.Profile;
import com.example.my_page.domain.Project;
import com.example.my_page.service.ProfileService;
import com.example.my_page.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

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

    @PostMapping("/storage")
    public String storage(@RequestParam("password") String password, RedirectAttributes redirectAttributes) {
        String ps = profileService.getPassword();

        if(ps.equals(password) && ps!=null) {
            return "storage";
        }else{
            System.out.print("응디");
            redirectAttributes.addFlashAttribute("storage_error", "비밀번호가 올바르지 않습니다.");
            return "redirect:/";
        }
    }

    @GetMapping("/storage")
        public String blockDirectStorageAccess() {
            return "redirect:/";
        }

}