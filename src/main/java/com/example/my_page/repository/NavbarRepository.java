package com.example.my_page.repository;

import com.example.my_page.domain.Navbar;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NavbarRepository extends JpaRepository<Navbar, Integer> {

}
