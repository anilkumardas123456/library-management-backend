package com.example.demo.serviceImp;
import com.example.demo.dto.MemberRequestDTO;
import com.example.demo.emun.MemberStatus;
import com.example.demo.entity.Member;
import com.example.demo.repository.MemberRepository;
import com.example.demo.service.MemberService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MemberServiceImpl
        implements MemberService {

    private final MemberRepository repository;

    @Override
    public Member addMember(MemberRequestDTO dto) {

        repository.findByEmail(dto.getEmail())
                .ifPresent(member -> {
                    throw new RuntimeException(
                            "Email already exists");
                });

        Member member = Member.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .status(MemberStatus.ACTIVE)
                .build();

        return repository.save(member);
    }

    @Override
    public Member updateMember(
            Long id,
            MemberRequestDTO dto) {

        Member member = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Member not found"));

        member.setName(dto.getName());

        return repository.save(member);
    }

    @Override
    public Member deactivateMember(Long id) {

        Member member = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Member not found"));

        member.setStatus(MemberStatus.INACTIVE);

        return repository.save(member);
    }

    @Override
    public List<Member> getAllMembers() {
        return repository.findAll();
    }

    @Override
    public Member getMemberById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Member not found"));
    }
}