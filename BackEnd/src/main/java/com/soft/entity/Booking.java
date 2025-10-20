package com.soft.entity;

import java.time.LocalDate;
import java.time.LocalTime;

import enums.BookingStatus;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "Booking")
public class Booking {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer Bookingid;
	
	@ManyToOne
	@JoinColumn(name = "user_id")
	private User user;
	
	@ManyToOne
	@JoinColumn(name = "provider_id")
	private Provider provider;
	
	private String name;
	private String phone;
	private LocalDate date;
	private LocalTime time;
	private String service;
	
	@Enumerated(EnumType.STRING)
	private BookingStatus bookingstats = BookingStatus.PENDING;



	public User getUser() {
		return user;
	}

	public void setUser(User user) {
		this.user = user;
	}

	public Provider getProvider() {
		return provider;
	}

	public void setProvider(Provider provider) {
		this.provider = provider;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public LocalDate getDate() {
		return date;
	}

	public void setDate(LocalDate date) {
		this.date = date;
	}

	public LocalTime getTime() {
		return time;
	}

	public void setTime(LocalTime time) {
		this.time = time;
	}

	public String getService() {
		return service;
	}

	public void setService(String service) {
		this.service = service;
	}

	public BookingStatus getBookingstats() {
		return bookingstats;
	}

	public void setBookingstats(BookingStatus bookingstats) {
		this.bookingstats = bookingstats;
	}

	
	
	public Integer getBookingid() {
		return Bookingid;
	}

	public void setBookingid(Integer bookingid) {
		Bookingid = bookingid;
	}

	public Booking(Integer bookingid, User user, Provider provider, String name, String phone, LocalDate date,
			LocalTime time, String service, BookingStatus bookingstats) {
		super();
		Bookingid = bookingid;
		this.user = user;
		this.provider = provider;
		this.name = name;
		this.phone = phone;
		this.date = date;
		this.time = time;
		this.service = service;
		this.bookingstats = bookingstats;
	}

	public Booking() {
		
	}
	
}
