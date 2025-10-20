package com.soft.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.soft.entity.Booking;
import com.soft.entity.User;
import com.soft.service.UserService;

@RestController
@RequestMapping("api/user")
@CrossOrigin("http://localhost:5173")
public class UserController {
	
	@Autowired
	private UserService uservice;
	
	@PostMapping("/signup")
	public ResponseEntity<?> saveUser(@RequestBody User user) {
		
		//try catch block to check whether it is correct or not
		try {
			User saveduser = uservice.createuser(user);
			//Set saved user's password to null before sending it back (Security issue)
			saveduser.setPassword(null);
			
			return new ResponseEntity<>(saveduser,HttpStatus.CREATED);
		} catch(Exception error) {
			return new ResponseEntity<>(error.getMessage(),HttpStatus.BAD_REQUEST); 
		}
	}
	
	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody User user) {
		try {
			User currentUser = uservice.loginCredentials(user.getEmail(), user.getPassword());
			return ResponseEntity.ok(currentUser);
		}catch(Exception e) {
			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}
	
	@GetMapping("/{userId}/services")
	public ResponseEntity<?> services(@PathVariable("userId") Integer id) {
		try {
			List<Booking> list = uservice.status(id);
			return ResponseEntity.ok(list);
		}catch (Exception e) {
			return ResponseEntity
	                .status(HttpStatus.INTERNAL_SERVER_ERROR)
	                .body("Error fetching services: " + e.getMessage());
		}
	}

}
