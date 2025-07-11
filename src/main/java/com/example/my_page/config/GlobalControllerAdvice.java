package com.example.my_page.config;

import com.example.my_page.domain.Navbar;
import com.example.my_page.service.NavbarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ModelAttribute;

import java.util.List;

@ControllerAdvice
public class GlobalControllerAdvice {
    
    @Autowired
    private NavbarService navbarService;
    
    @ModelAttribute("navItems")
    public List<Navbar> addNavItemsToModel() {
        return navbarService.getAllNavItems();
    }
}
