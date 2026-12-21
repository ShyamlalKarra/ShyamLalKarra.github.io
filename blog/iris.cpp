#include <cassert>
#include <cstddef>
#include <cstdint>
#include <iostream>
#include <random>
#include <vector>

using Bit = std::uint8_t;
struct Counts {
    std::uint64_t different, valid;
    bool operator==(const Counts&) const = default;
};

// Each byte represents one bit. The mask is the intersection of valid positions.
Counts compare_bits(const Bit* a, const Bit* b, const Bit* mask, std::size_t n) {
    std::uint64_t different = 0, valid = 0;
    for (std::size_t i = 0; i < n; ++i) {
        different += (a[i] ^ b[i]) & mask[i];
        valid += mask[i];
    }
    return {different, valid};
}

int main() {
    std::mt19937 rng(42);
    for (std::size_t n = 0; n <= 1024; ++n) {
        std::vector<Bit> a(n), b(n), mask(n);
        for (int mode = 0; mode < 3; ++mode) {
            Counts expected{};
            for (std::size_t i = 0; i < n; ++i) {
                a[i] = rng() & 1;
                b[i] = rng() & 1;
                mask[i] = mode == 2 ? rng() & 1 : mode;
                if (mask[i]) {
                    ++expected.valid;
                    if (a[i] != b[i]) ++expected.different;
                }
            }
            assert(compare_bits(a.data(), b.data(), mask.data(), n) == expected);
        }
    }
    std::cout << "3075 comparisons passed\n";
}
