package com.example.my_page.service;


import com.example.my_page.domain.Navbar;
import com.example.my_page.repository.NavbarRepository;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@NoArgsConstructor
public class NavbarService {

    @Autowired
    private NavbarRepository navbarRepository;

    public List<Navbar> getAllNavItems(){
        return navbarRepository.findAll();
    }

}
