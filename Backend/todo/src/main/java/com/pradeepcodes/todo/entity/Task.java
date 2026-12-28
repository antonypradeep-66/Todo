package com.pradeepcodes.todo.entity;

import jakarta.persistence.Entity;


public record Task (
    int id,
    String name,
    boolean status
) {}
