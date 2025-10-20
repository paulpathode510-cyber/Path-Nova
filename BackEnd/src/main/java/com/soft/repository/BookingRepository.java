package com.soft.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.soft.entity.Booking;
import com.soft.entity.User;

import enums.BookingStatus;


@Repository
public interface BookingRepository extends JpaRepository<Booking, Integer> {
	List<Booking> findByBookingstats(BookingStatus bookingstats);
	List<Booking> findByUserId(Integer id);
}
