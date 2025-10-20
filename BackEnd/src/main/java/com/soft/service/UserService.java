package com.soft.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.soft.entity.Booking;
import com.soft.entity.User;
import com.soft.repository.BookingRepository;
import com.soft.repository.UserRepository;

@Service
public class UserService {
	
	@Autowired
	private UserRepository urepo;
	
	@Autowired
	private BookingRepository brepo;
	
	public User createuser(User user) throws Exception {
		
		if(urepo.findByEmail(user.getEmail()).isPresent()) {
			throw new Exception("Email Already Exists");
		} 
		if(urepo.findByPhoneNumber(user.getPhoneNumber()).isPresent()) {
			throw new Exception("Phone Number Already Exists");
		}
		
		return urepo.save(user);
	}
	
	public User loginCredentials(String email,String password) throws Exception {
		
		try {
			User user = urepo.findByEmail(email)
                    .orElseThrow(() -> new Exception("User not found with this email"));
			
			if(!password.equals(user.getPassword())) {
				throw new Exception("Invalid Password");
			}
			
			return user;
		}catch(Exception e) {
			throw new Exception("Login Failed: " + e.getMessage());
		}
	}
	
	public List<Booking> status(Integer id) {
		return brepo.findByUserId(id);
	}
}
