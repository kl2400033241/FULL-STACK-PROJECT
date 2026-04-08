package com.naveen.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender jms;

    public void sendEmail(String toEmailId, String username) {

        SimpleMailMessage smm = new SimpleMailMessage();
        smm.setTo(toEmailId);
        smm.setSubject("Account Created Successfully ✅");

        smm.setText(
                "Hello " + username + ",\n\n" +
                "Your account has been created successfully 🎉\n\n" +
                "You can now login and use our platform.\n\n" +
                "Regards,\nTeam Naveen"
        );

        jms.send(smm);
    }
}