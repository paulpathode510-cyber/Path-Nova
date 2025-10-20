package com.soft.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.soft.entity.Provider;
import com.soft.repository.ProviderRepository;

@Service
public class ProviderService {
	
	@Autowired
	private ProviderRepository prepo;

	public Provider createprovider(Provider provider) throws Exception {
		if(prepo.findByEmail(provider.getEmail()).isPresent()) {
			throw new Exception("Email Already Registered");
		}
		if(prepo.findByPhoneNumber(provider.getPhoneNumber()).isPresent()) {
			throw new Exception("Phone Number already Registered");
		}
		return prepo.save(provider);
	}
	
}
