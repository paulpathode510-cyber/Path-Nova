package com.soft.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.soft.entity.Booking;
import com.soft.entity.Provider;
import com.soft.entity.User;
import com.soft.repository.BookingRepository;
import com.soft.repository.ProviderRepository;
import com.soft.repository.UserRepository;

import enums.BookingStatus;

@Service
public class BookingService {
	
	@Autowired
	private BookingRepository brepo;
	
	@Autowired
	private UserRepository urepo;
	
	@Autowired
	private ProviderRepository prepo;
	
	public Booking saveBooking(Booking booking) {
		User user = urepo.findById(booking.getUser().getId()).orElseThrow(() -> new RuntimeException("User Not Found"));
		booking.setUser(user);
		return brepo.save(booking);
	}
	
	public List<Booking> allbookings() {
		return brepo.findByBookingstats(BookingStatus.PENDING);
	}
	
	public void booked(Integer bookId,Integer providerId) {
		Booking booking = brepo.findById(bookId).orElseThrow( () -> new RuntimeException("Booking Id not found" + bookId));
		Provider provider = prepo.findById(providerId).orElseThrow( () -> new RuntimeException("Provider Id not found" + providerId));
		booking.setProvider(provider);
		booking.setBookingstats(BookingStatus.ACCEPTED);
		
		brepo.save(booking);	
	}
}
