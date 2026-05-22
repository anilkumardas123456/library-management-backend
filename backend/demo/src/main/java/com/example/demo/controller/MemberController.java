package com.example.demo.controller;


import com.example.demo.dto.MemberRequestDTO;
import com.example.demo.entity.Member;
import com.example.demo.service.MemberService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/members")
@RequiredArgsConstructor
@CrossOrigin("*")
public class MemberController {

    private final MemberService service;

    @PostMapping
    public Member addMember(
            @Valid @RequestBody MemberRequestDTO dto) {

        return service.addMember(dto);
    }

    @PutMapping("/{id}")
    public Member updateMember(
            @PathVariable Long id,
            @Valid @RequestBody MemberRequestDTO dto) {

        return service.updateMember(id, dto);
    }

    @PutMapping("/{id}/deactivate")
    public Member deactivateMember(
            @PathVariable Long id) {

        return service.deactivateMember(id);
    }

    @GetMapping
    public List<Member> getAllMembers() {
        return service.getAllMembers();
    }

    @GetMapping("/{id}")
    public Member getMemberById(
            @PathVariable Long id) {

        return service.getMemberById(id);
    }
}