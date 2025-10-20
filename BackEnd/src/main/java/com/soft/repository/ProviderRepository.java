package com.soft.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.soft.entity.Provider;
import java.util.List;


@Repository
public interface ProviderRepository extends JpaRepository<Provider, Integer> {
	Optional<Provider> findByPhoneNumber(String PhoneNumber);
	Optional<Provider> findByEmail(String email);
}
