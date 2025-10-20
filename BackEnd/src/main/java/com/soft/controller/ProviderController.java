package com.soft.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.soft.entity.Provider;
import com.soft.service.ProviderService;

@RestController
@RequestMapping("api/provider")
@CrossOrigin("http://localhost:5173")
public class ProviderController {
	
	@Autowired
	private ProviderService pservice;

	@PostMapping("/signup")
	public ResponseEntity<?> signup(@RequestBody Provider provider) {
		
		try {
			Provider provider1 = pservice.createprovider(provider);
			provider1.setPassword(null);
			return new ResponseEntity<>(provider1,HttpStatus.CREATED);	
		}catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
		}
	}
	
}
