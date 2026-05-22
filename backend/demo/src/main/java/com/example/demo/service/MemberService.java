package com.example.demo.service;



import com.example.demo.dto.MemberRequestDTO;
import com.example.demo.entity.Member;

import java.util.List;

public interface MemberService {

    Member addMember(MemberRequestDTO dto);

    Member updateMember(Long id, MemberRequestDTO dto);

    Member deactivateMember(Long id);

    List<Member> getAllMembers();

    Member getMemberById(Long id);
}