package com.naveen.service;

import java.util.Collections;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.naveen.repository.UserRepository;

@Service
public class CustomUserDetailsService implements UserDetailsService {

 @Autowired
 private UserRepository repo;

 @Override
 public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

     com.naveen.model.User user = repo.findByEmail(email)
             .orElseThrow(() -> new UsernameNotFoundException("User not found"));

     return new org.springframework.security.core.userdetails.User(
             user.getName(),
             user.getPassword(),
             Collections.singleton(new SimpleGrantedAuthority("ROLE_"+user.getRole()))
     );
 }
}