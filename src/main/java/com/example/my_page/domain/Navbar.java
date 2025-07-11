package com.example.my_page.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@NoArgsConstructor
@Getter @Setter
@Table(name = "nav_bar")
public class Navbar {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "bar_id")
    private int id;

    @Column(name = "bar_name")
    private String barName;

    @Column(name = "bar_url")
    private String barUrl;
}
