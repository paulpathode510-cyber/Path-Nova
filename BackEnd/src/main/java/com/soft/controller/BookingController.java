package com.soft.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.soft.entity.Booking;
import com.soft.service.BookingService;

@RestController
@RequestMapping("api/bookings")
@CrossOrigin("http://localhost:5173")
public class BookingController {
	
	@Autowired
	private BookingService service;
	
	@PostMapping("/book")
	public ResponseEntity<?> bookservice(@RequestBody Booking booking) {
		try {
			service.saveBooking(booking);
			return ResponseEntity.status(HttpStatus.CREATED).build();
		}catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
		}
	}
	
	@GetMapping("/pending")
	public ResponseEntity<?> allservice() {
		List<Booking> list = service.allbookings();
		return ResponseEntity.ok(list);
	}
	
	@PutMapping("/accepted")
	public ResponseEntity<?> accepted(@RequestBody Map<String, Integer> payload) {
	    Integer bookingId = payload.get("bookingid");
	    Integer providerId = payload.get("providerId");
	    service.booked(bookingId, providerId);
	    return ResponseEntity.ok("Success");
	}

}
